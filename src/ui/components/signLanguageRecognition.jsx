import { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as tf from "@tensorflow/tfjs";
import { Video, VideoOff } from "lucide-react";
import {
    setCameraActive,
    setSigningActive,
    setHandTrackingActive,
    appendTranslationText,
    setAccuracy,
    setShowCameraPreview
} from "../redux/reducers/assistantReducer";
import { drawRect, basicLabelMap } from "../utils";
import { webSocketService } from "../services/webSocketService";

const MODEL_URL = 'https://kivoe-sign-model.s3.eu-gb.cloud-object-storage.appdomain.cloud/model.json';
const CONFIDENCE_THRESHOLD = 0.75;

export const SignLanguageRecognition = () => {
    const dispatch = useDispatch();
    const { currentView, showCameraPreview } = useSelector((state) => state.assistant);
    const { translationMood } = useSelector((state) => state.settings);

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const modelRef = useRef(null);
    const animationFrameRef = useRef(null);
    const streamRef = useRef(null);

    const detect = useCallback(async () => {
        if (
            !videoRef.current ||
            videoRef.current.readyState !== 4 ||
            !modelRef.current ||
            !canvasRef.current
        ) {
            animationFrameRef.current = requestAnimationFrame(detect);
            return;
        }

        const startTime = performance.now();
        const video = videoRef.current;
        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        video.width = videoWidth;
        video.height = videoHeight;

        const canvasElement = canvasRef.current;
        canvasElement.width = videoWidth;
        canvasElement.height = videoHeight;

        try {
            const img = tf.browser.fromPixels(video);
            const resized = tf.image.resizeBilinear(img, [640, 480]);
            const casted = resized.cast('int32');
            const expanded = casted.expandDims(0);
            const obj = await modelRef.current.executeAsync(expanded);

            const boxes = await obj[1].array();
            const classes = await obj[2].array();
            const scores = await obj[4].array();

            const endTime = performance.now();
            const maxScore = scores[0] ? Math.max(...scores[0]) : 0;

            dispatch(setAccuracy(Math.round(maxScore * 100)));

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

            // Update signing active state based on real-time detections
            dispatch(setSigningActive(detectedSigns.length > 0));

            if (detectedSigns.length > 0) {
                const newWord = detectedSigns[0];
                dispatch(appendTranslationText(newWord));

                // Send translation to other meeting participants via WebSocket
                if (webSocketService.isConnected()) {
                    webSocketService.sendTranslation(newWord, Math.round(maxScore * 100), translationMood || 'neutral');
                }
            }

            const ctx = canvasElement.getContext("2d");
            ctx.save();
            ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);

            drawRect(boxes[0], classes[0], scores[0], CONFIDENCE_THRESHOLD, videoWidth, videoHeight, ctx);

            ctx.restore();

            tf.dispose([img, resized, casted, expanded, obj]);

        } catch (error) {
            console.error('[SLR] Error during detection:', error);
        }

        animationFrameRef.current = requestAnimationFrame(detect);
    }, [dispatch, translationMood]);

    const startCamera = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480 }
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                streamRef.current = stream;
                dispatch(setCameraActive(true));
                dispatch(setHandTrackingActive(true));
            }
        } catch (error) {
            console.error('[SLR] Error accessing camera:', error);
            dispatch(setCameraActive(false));
        }
    }, [dispatch]);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        dispatch(setCameraActive(false));
        dispatch(setHandTrackingActive(false));
        dispatch(setSigningActive(false));
    }, [dispatch]);

    // Set up WebSocket listeners for incoming translations
    useEffect(() => {
        const handleIncomingTranslation = (data) => {
            console.log('[SLR] Received translation from remote user:', data);
            // You could display this in a separate UI area for remote user's signs
            // For now, just log it - implement UI as needed
        };

        webSocketService.onTranslationReceived = handleIncomingTranslation;

        return () => {
            webSocketService.onTranslationReceived = null;
        };
    }, []);

    useEffect(() => {
        if (currentView !== "translate") {
            stopCamera();
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            return;
        }

        const loadModelAndStartDetection = async () => {
            if (!modelRef.current) {
                try {
                    console.log('[SLR] Loading model...');
                    modelRef.current = await tf.loadGraphModel(MODEL_URL);
                    console.log('[SLR] Model loaded successfully');
                    dispatch(setSigningActive(true));
                } catch (error) {
                    console.error('[SLR] Error loading model:', error);
                    return;
                }
            }

            await startCamera();
            animationFrameRef.current = requestAnimationFrame(detect);
        };

        loadModelAndStartDetection();

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            stopCamera();
        };
    }, [currentView, detect, startCamera, stopCamera, dispatch]);

    const handleTogglePreview = () => {
        dispatch(setShowCameraPreview(!showCameraPreview));
    };

    if (currentView !== "translate") return null;

    return (
        <div className="w-full flex flex-col gap-2">
            <div
                className="flex items-center gap-2 assistant-item cursor-pointer hover:opacity-80 transition-opacity w-fit"
                onClick={handleTogglePreview}
            >
                {showCameraPreview ? <VideoOff size={14} /> : <Video size={14} />}
                <p className="!text-xxs">Preview camera</p>
            </div>

            {showCameraPreview && (
                <div className="w-full h-64 relative bg-black/40 rounded-lg overflow-hidden">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    <canvas
                        ref={canvasRef}
                        className="absolute top-0 left-0 w-full h-full"
                    />
                </div>
            )}
        </div>
    );
};
