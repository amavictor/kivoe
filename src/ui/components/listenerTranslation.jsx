import { useCallback, useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { X, Volume2, VolumeX, Loader2, Users } from "lucide-react";
import { useDraggable } from "../hooks/useDraggable";
import { generateSpeech } from "../services/ttsService";
import { webSocketService } from "../services/webSocketService";

// Mood display mapping
const MOOD_DISPLAY = {
    neutral: { label: 'Neutral', emoji: '' },
    happy: { label: 'Happy', emoji: '' },
    calm: { label: 'Calm', emoji: '' },
    excited: { label: 'Excited', emoji: '' },
};

/**
 * ListenerTranslation Component
 *
 * This component is for listeners/interviewers/teachers who join a meeting
 * via WebSocket link to see and hear translations from the signing user.
 *
 * Features:
 * - Shows incoming translations from WebSocket
 * - Displays accuracy and mood
 * - Plays voice using Eleven Labs TTS
 * - Auto-play option for voice
 */
export const ListenerTranslation = ({ onClose }) => {
    const dispatch = useDispatch();
    const { voiceId } = useSelector((state) => state.settings);

    const { position, isDragging, handleDragStart } = useDraggable({
        x: window.innerWidth / 2 - 300,
        y: window.innerHeight / 2 - 200
    });

    const [size, setSize] = useState({ width: 600, height: 400 });
    const [isResizing, setIsResizing] = useState(false);
    const [resizeEdge, setResizeEdge] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [autoPlayVoice, setAutoPlayVoice] = useState(true);
    const [isConnected, setIsConnected] = useState(false);

    // Received translation state
    const [receivedTranslation, setReceivedTranslation] = useState('');
    const [receivedAccuracy, setReceivedAccuracy] = useState(0);
    const [receivedMood, setReceivedMood] = useState('neutral');
    const [participantCount, setParticipantCount] = useState(0);

    const containerRef = useRef(null);
    const resizeStartPos = useRef({ x: 0, y: 0, width: 0, height: 0 });
    const audioRef = useRef(null);
    const audioQueueRef = useRef([]);
    const isProcessingQueueRef = useRef(false);

    const handleMouseEnter = useCallback(() => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(false);
        }
    }, []);

    const handleMouseLeave = useCallback(() => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(true, { forward: true });
        }
    }, []);

    const handleClose = useCallback(() => {
        // Disconnect from WebSocket
        webSocketService.disconnect();
        onClose?.();
    }, [onClose]);

    // Play voice using Eleven Labs TTS
    const playVoice = useCallback(async (text) => {
        if (!text || isPlaying) return;

        try {
            setIsPlaying(true);
            const selectedVoiceId = voiceId || 'EXAVITQu4vr4xnSDxMaL'; // Default to Ava
            const audioBlob = await generateSpeech(selectedVoiceId, text);
            const audioUrl = URL.createObjectURL(audioBlob);

            if (audioRef.current) {
                audioRef.current.pause();
                URL.revokeObjectURL(audioRef.current.src);
            }

            const audio = new Audio(audioUrl);
            audioRef.current = audio;

            audio.onended = () => {
                setIsPlaying(false);
                URL.revokeObjectURL(audioUrl);
                // Process next in queue
                processAudioQueue();
            };

            audio.onerror = () => {
                setIsPlaying(false);
                URL.revokeObjectURL(audioUrl);
                processAudioQueue();
            };

            await audio.play();
        } catch (error) {
            console.error('[ListenerTranslation] Error playing voice:', error);
            setIsPlaying(false);
            processAudioQueue();
        }
    }, [voiceId, isPlaying]);

    // Queue audio for sequential playback
    const queueAudio = useCallback((text) => {
        audioQueueRef.current.push(text);
        if (!isProcessingQueueRef.current) {
            processAudioQueue();
        }
    }, []);

    // Process audio queue
    const processAudioQueue = useCallback(() => {
        if (audioQueueRef.current.length === 0) {
            isProcessingQueueRef.current = false;
            return;
        }

        isProcessingQueueRef.current = true;
        const nextText = audioQueueRef.current.shift();
        playVoice(nextText);
    }, [playVoice]);

    // Stop playing voice
    const handleStopVoice = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
        audioQueueRef.current = [];
        isProcessingQueueRef.current = false;
    }, []);

    // Manual play button
    const handlePlayVoice = useCallback(() => {
        if (receivedTranslation) {
            playVoice(receivedTranslation);
        }
    }, [receivedTranslation, playVoice]);

    // Toggle auto-play
    const handleToggleAutoPlay = useCallback(() => {
        setAutoPlayVoice(!autoPlayVoice);
    }, [autoPlayVoice]);

    // Set up WebSocket listeners
    useEffect(() => {
        const handleTranslation = (data) => {
            console.log('[ListenerTranslation] Received translation:', data);
            setReceivedTranslation(data.text || '');
            setReceivedAccuracy(data.accuracy || 0);
            if (data.mood) {
                setReceivedMood(data.mood);
            }

            // Auto-play voice if enabled
            if (autoPlayVoice && data.text) {
                queueAudio(data.text);
            }
        };

        const handleParticipantJoined = (data) => {
            console.log('[ListenerTranslation] Participant joined:', data);
            setParticipantCount(prev => prev + 1);
        };

        const handleParticipantLeft = (data) => {
            console.log('[ListenerTranslation] Participant left:', data);
            setParticipantCount(prev => Math.max(0, prev - 1));
        };

        const handleOpen = () => {
            setIsConnected(true);
        };

        const handleClose = () => {
            setIsConnected(false);
        };

        // Register callbacks
        webSocketService.onTranslationReceived = handleTranslation;
        webSocketService.onParticipantJoined = handleParticipantJoined;
        webSocketService.onParticipantLeft = handleParticipantLeft;
        webSocketService.onOpen = handleOpen;
        webSocketService.onClose = handleClose;

        // Check initial connection state
        setIsConnected(webSocketService.isConnected());

        return () => {
            webSocketService.onTranslationReceived = null;
            webSocketService.onParticipantJoined = null;
            webSocketService.onParticipantLeft = null;
            webSocketService.onOpen = null;
            webSocketService.onClose = null;
        };
    }, [autoPlayVoice, queueAudio]);

    // Cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                URL.revokeObjectURL(audioRef.current.src);
            }
        };
    }, []);

    const handleResizeStart = useCallback((e, edge) => {
        e.preventDefault();
        e.stopPropagation();
        setIsResizing(true);
        setResizeEdge(edge);
        resizeStartPos.current = {
            x: e.clientX,
            y: e.clientY,
            width: size.width,
            height: size.height
        };
    }, [size]);

    useEffect(() => {
        if (!isResizing) return;

        const handleMouseMove = (e) => {
            const deltaX = e.clientX - resizeStartPos.current.x;
            const deltaY = e.clientY - resizeStartPos.current.y;

            setSize(prev => {
                let newWidth = prev.width;
                let newHeight = prev.height;

                if (resizeEdge?.includes('right')) {
                    newWidth = Math.max(400, resizeStartPos.current.width + deltaX);
                }
                if (resizeEdge?.includes('left')) {
                    newWidth = Math.max(400, resizeStartPos.current.width - deltaX);
                }
                if (resizeEdge?.includes('bottom')) {
                    newHeight = Math.max(250, resizeStartPos.current.height + deltaY);
                }
                if (resizeEdge?.includes('top')) {
                    newHeight = Math.max(250, resizeStartPos.current.height - deltaY);
                }

                return { width: newWidth, height: newHeight };
            });
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            setResizeEdge(null);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, resizeEdge]);

    const moodInfo = MOOD_DISPLAY[receivedMood] || MOOD_DISPLAY.neutral;

    return (
        <div
            ref={containerRef}
            className="fixed pointer-events-auto z-50"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${size.width}px`,
                height: `${size.height}px`,
                cursor: isDragging ? 'grabbing' : 'default'
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="w-full h-full assistant-body rounded-2xl flex flex-col overflow-hidden border border-blue-500/30">
                {/* Header */}
                <div
                    className="w-full flex items-center justify-between !p-4 border-b border-white/10 cursor-grab active:cursor-grabbing bg-blue-500/10"
                    onMouseDown={handleDragStart}
                >
                    <div className="flex items-center gap-2">
                        <Users size={16} className="text-blue-400" />
                        <p className="!text-xs font-medium text-white">Listening to Translation</p>
                        {/* Connection Status */}
                        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Accuracy Badge */}
                        <div className="!px-2 !py-1 bg-white/10 rounded">
                            <p className="!text-xxs font-medium text-white/70">
                                Accuracy: <span className="font-bold text-white">{receivedAccuracy}%</span>
                            </p>
                        </div>

                        {/* Mood Badge */}
                        <div className="!px-2 !py-1 bg-white/10 rounded">
                            <p className="!text-xxs font-medium text-white/70">
                                {moodInfo.emoji} {moodInfo.label}
                            </p>
                        </div>

                        {/* Play Voice Button */}
                        <div
                            className={`cursor-pointer rounded p-1.5 transition-colors ${
                                isPlaying ? 'bg-primary' : 'hover:bg-white/20'
                            } ${!receivedTranslation ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                isPlaying ? handleStopVoice() : handlePlayVoice();
                            }}
                            onMouseDown={(e) => e.stopPropagation()}
                            title={isPlaying ? 'Stop voice' : 'Play voice'}
                        >
                            {isPlaying ? (
                                <VolumeX size={16} className="text-white" />
                            ) : (
                                <Volume2 size={16} className="text-white/70" />
                            )}
                        </div>

                        {/* Close Button */}
                        <div
                            className="cursor-pointer hover:bg-white/20 rounded p-1 transition-colors"
                            onClick={handleClose}
                            onMouseDown={(e) => e.stopPropagation()}
                        >
                            <X size={16} className="text-white/70" />
                        </div>
                    </div>
                </div>

                {/* Translation Content */}
                <div className="flex-1 overflow-y-auto !p-8 flex items-center justify-center">
                    {receivedTranslation ? (
                        <p className="text-white text-3xl font-bold leading-relaxed break-words text-center">
                            {receivedTranslation}
                        </p>
                    ) : (
                        <div className="text-center">
                            <p className="text-white/50 text-xl">
                                {isConnected
                                    ? "Waiting for translation..."
                                    : "Not connected to meeting"
                                }
                            </p>
                            {!isConnected && (
                                <p className="text-white/30 text-sm mt-2">
                                    Join a meeting to receive translations
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="w-full !p-3 border-t border-white/10 flex items-center justify-between">
                    {/* Connection info */}
                    <div className="flex items-center gap-2">
                        <span className="!text-xxs text-white/50">
                            {isConnected ? `Connected` : 'Disconnected'}
                        </span>
                    </div>

                    {/* Auto-play toggle */}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <span className="!text-xxs text-white/50">Auto-play voice</span>
                        <div
                            onClick={handleToggleAutoPlay}
                            className={`w-10 h-5 rounded-full transition-colors relative ${
                                autoPlayVoice ? 'bg-primary' : 'bg-white/20'
                            }`}
                        >
                            <div
                                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                                    autoPlayVoice ? 'translate-x-5' : 'translate-x-0.5'
                                }`}
                            />
                        </div>
                    </label>
                </div>

                {/* Resize Handles */}
                <div
                    className="absolute bottom-0 right-0 w-6 h-6 cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'bottom-right')}
                />
                <div
                    className="absolute bottom-0 left-0 w-6 h-6 cursor-nesw-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'bottom-left')}
                />
                <div
                    className="absolute top-0 right-0 w-6 h-6 cursor-nesw-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'top-right')}
                />
                <div
                    className="absolute top-0 left-0 w-6 h-6 cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'top-left')}
                />
            </div>
        </div>
    );
};

export default ListenerTranslation;
