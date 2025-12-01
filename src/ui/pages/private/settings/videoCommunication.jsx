import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as tf from "@tensorflow/tfjs";
import { VideoFeed, Switch } from "../../../components";
import { LiveTranslation, GestureRecognition, VideoAccessibility } from "./components";
import {
    updateVideoCommunication,
    updateVideoAccessibility,
} from "../../../redux/reducers/settingsReducer";
import { drawRect, basicLabelMap } from "../../../utils";

const MODEL_URL = 'https://kivoe-sign-model.s3.eu-gb.cloud-object-storage.appdomain.cloud/model.json';
const CONFIDENCE_THRESHOLD = 0.75;

const VideoCommunication = () => {
    const { videoCommunication } = useSelector((state) => state.settings);
    const dispatch = useDispatch();

    const videoFeedRef = useRef(null);
    const modelRef = useRef(null);
    const animationFrameRef = useRef(null);

    const [translationText, setTranslationText] = useState("");
    const [accuracy, setAccuracy] = useState(0);
    const [latency, setLatency] = useState(0);
    const [frameRate, setFrameRate] = useState(0);
    const [isModelLoading, setIsModelLoading] = useState(false);

    const handleVideoStatusChange = useCallback((status) => {
        dispatch(updateVideoCommunication(status));
    }, [dispatch]);

    const handleClearTranslation = useCallback(() => {
        setTranslationText("");
    }, []);

    const handleAccessibilityToggle = useCallback((key, value) => {
        dispatch(updateVideoAccessibility({ [key]: value }));
    }, [dispatch]);

    const handleCameraToggle = useCallback((isActive) => {
        dispatch(updateVideoCommunication({ isActive }));
    }, [dispatch]);

    const detect = useCallback(async () => {
        if (
            !videoFeedRef.current?.video ||
            videoFeedRef.current.video.readyState !== 4 ||
            !modelRef.current
        ) {
            animationFrameRef.current = requestAnimationFrame(detect);
            return;
        }

        const startTime = performance.now();
        const video = videoFeedRef.current.video;
        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        video.width = videoWidth;
        video.height = videoHeight;

        const canvasElement = videoFeedRef.current.canvas;
        if (!canvasElement) {
            animationFrameRef.current = requestAnimationFrame(detect);
            return;
        }

        canvasElement.width = videoWidth;
        canvasElement.height = videoHeight;

        try {
            // Make Detections
            const img = tf.browser.fromPixels(video);
            const resized = tf.image.resizeBilinear(img, [640, 480]);
            const casted = resized.cast('int32');
            const expanded = casted.expandDims(0);
            const obj = await modelRef.current.executeAsync(expanded);

            const boxes = await obj[1].array();
            const classes = await obj[2].array();
            const scores = await obj[4].array();

            // Calculate metrics
            const endTime = performance.now();
            const detectionLatency = Math.round(endTime - startTime);
            const maxScore = scores[0] ? Math.max(...scores[0]) : 0;
            const fps = detectionLatency > 0 ? Math.round(1000 / detectionLatency) : 0;

            setLatency(detectionLatency);
            setAccuracy(Math.round(maxScore * 100));
            setFrameRate(fps);

            // Update translation text - build sentences instead of replacing
            const detectedSigns = [];
            if (scores[0]) {
                for (let i = 0; i < scores[0].length; i++) {
                    if (scores[0][i] > CONFIDENCE_THRESHOLD) {
                        const classId = classes[0][i];
                        if (basicLabelMap[classId]) {
                            detectedSigns.push(basicLabelMap[classId].name);
                        }
                    }
                }
            }

            // Build sentences by appending new words (avoid repetition)
            if (detectedSigns.length > 0) {
                const newWord = detectedSigns[0];
                setTranslationText(prevText => {
                    if (!prevText.trim()) {
                        return newWord;
                    }

                    // Split both previous text and new word to handle phrases
                    const newWordParts = newWord.trim().split(' ').filter(w => w);
                    const prevWords = prevText.trim().split(' ').filter(w => w);

                    // Check if the new word/phrase matches the end of previous text
                    const newWordLength = newWordParts.length;
                    const lastNWords = prevWords.slice(-newWordLength);

                    // Don't repeat if the new word/phrase is the same as the last N words
                    if (lastNWords.join(' ').toLowerCase() === newWordParts.join(' ').toLowerCase()) {
                        return prevText;
                    }

                    // Also check if just the last word matches the first word of new phrase
                    const lastWord = prevWords[prevWords.length - 1];
                    const firstNewWord = newWordParts[0];

                    if (lastWord?.toLowerCase() === firstNewWord?.toLowerCase() && newWordParts.length === 1) {
                        return prevText;
                    }

                    return `${prevText} ${newWord}`;
                });
            }

            // Draw mesh with optimized rendering
            const ctx = canvasElement.getContext("2d");
            ctx.save();
            ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);

            drawRect(boxes[0], classes[0], scores[0], CONFIDENCE_THRESHOLD, videoWidth, videoHeight, ctx);

            ctx.restore();

            // Cleanup tensors
            tf.dispose([img, resized, casted, expanded, obj]);

        } catch (error) {
            console.error('[Detection] Error during detection:', error);
        }

        animationFrameRef.current = requestAnimationFrame(detect);
    }, []);

    // Load model and start detection
    useEffect(() => {
        if (!videoCommunication?.isActive) {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            return;
        }

        const runDetection = async () => {
            // Load model
            if (!modelRef.current) {
                setIsModelLoading(true);
                try {
                    console.log('[Detection] Loading model from:', MODEL_URL);
                    modelRef.current = await tf.loadGraphModel(MODEL_URL);
                    console.log('[Detection] ✅ Model loaded successfully');
                    setIsModelLoading(false);
                } catch (error) {
                    console.error('[Detection] ❌ Error loading model:', error);
                    setIsModelLoading(false);
                    return;
                }
            }

            // Start detection loop
            animationFrameRef.current = requestAnimationFrame(detect);
        };

        runDetection();

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [videoCommunication?.isActive, detect]);

    return (
        <div className="w-full h-full flex flex-col gap-4 pb-10">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                    <p className="!text-sm font-medium text-text">Camera</p>
                    <div className="flex items-center gap-3">
                        {isModelLoading && (
                            <span className="text-xs text-text/70">Loading model...</span>
                        )}
                        <Switch
                            checked={videoCommunication?.isActive ?? false}
                            onChange={handleCameraToggle}
                        />
                    </div>
                </div>
                <div className="h-[80vh]">
                    <VideoFeed
                        ref={videoFeedRef}
                        isActive={videoCommunication?.isActive ?? false}
                        onStatusChange={handleVideoStatusChange}
                    />
                </div>
            </div>

            <div className="flex flex-col h-full gap-4">
                <div className="flex items-center justify-between w-full gap-4">
                    <LiveTranslation
                        translationText={translationText}
                        onClear={handleClearTranslation}
                    />

                    <GestureRecognition
                        accuracy={accuracy}
                        latency={latency}
                        frameRate={frameRate}
                        isActive={videoCommunication?.isActive ?? false}
                    />
                </div>

                <VideoAccessibility
                    settings={videoCommunication?.accessibility}
                    onToggle={handleAccessibilityToggle}
                />
            </div>
        </div>
    );
};

export default memo(VideoCommunication);
