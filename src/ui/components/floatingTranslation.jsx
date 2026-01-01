import { useCallback, useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { X, Volume2, VolumeX, RotateCcw, Send, Loader2 } from "lucide-react";
import { useDraggable } from "../hooks/useDraggable";
import { setShowFloatingTranslation, clearTranslationText } from "../redux/reducers/assistantReducer";
import { setAutoSendTranslation, setTranslationMood } from "../redux/reducers/settingsReducer";
import { generateSpeech } from "../services/ttsService";
import { webSocketService } from "../services/webSocketService";

// Mood options for translation
const MOODS = [
    { id: 'neutral', label: 'Neutral', emoji: '' },
    { id: 'happy', label: 'Happy', emoji: '' },
    { id: 'calm', label: 'Calm', emoji: '' },
    { id: 'excited', label: 'Excited', emoji: '' },
];

export const FloatingTranslation = () => {
    const dispatch = useDispatch();
    const { translationText, accuracy, showFloatingTranslation } = useSelector((state) => state.assistant);
    const { voiceId, autoSendTranslation, translationMood } = useSelector((state) => state.settings);

    const { position, isDragging, handleDragStart } = useDraggable({
        x: window.innerWidth / 2 - 350,
        y: window.innerHeight / 2 - 250
    });

    const [size, setSize] = useState({ width: 700, height: 500 });
    const [isResizing, setIsResizing] = useState(false);
    const [resizeEdge, setResizeEdge] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const containerRef = useRef(null);
    const resizeStartPos = useRef({ x: 0, y: 0, width: 0, height: 0 });
    const audioRef = useRef(null);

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
        dispatch(setShowFloatingTranslation(false));
    }, [dispatch]);

    // Play voice using Eleven Labs TTS
    const handlePlayVoice = useCallback(async () => {
        if (!translationText || isPlaying) return;

        try {
            setIsPlaying(true);
            const selectedVoiceId = voiceId || 'EXAVITQu4vr4xnSDxMaL'; // Default to Ava
            const audioBlob = await generateSpeech(selectedVoiceId, translationText);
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
            };

            audio.onerror = () => {
                setIsPlaying(false);
                URL.revokeObjectURL(audioUrl);
            };

            await audio.play();
        } catch (error) {
            console.error('[FloatingTranslation] Error playing voice:', error);
            setIsPlaying(false);
        }
    }, [translationText, voiceId, isPlaying]);

    // Stop playing voice
    const handleStopVoice = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
    }, []);

    // Clear/retry translation
    const handleClearTranslation = useCallback(() => {
        dispatch(clearTranslationText());
        handleStopVoice();
    }, [dispatch, handleStopVoice]);

    // Toggle auto-send
    const handleToggleAutoSend = useCallback(() => {
        dispatch(setAutoSendTranslation(!autoSendTranslation));
    }, [dispatch, autoSendTranslation]);

    // Send translation manually
    const handleSendTranslation = useCallback(async () => {
        if (!translationText || isSending) return;

        try {
            setIsSending(true);

            // Send via WebSocket if connected
            if (webSocketService.isConnected()) {
                webSocketService.sendTranslation(translationText, accuracy);
            }

            // Optional: Also play the voice when sending
            if (voiceId) {
                await handlePlayVoice();
            }

            setIsSending(false);
        } catch (error) {
            console.error('[FloatingTranslation] Error sending translation:', error);
            setIsSending(false);
        }
    }, [translationText, accuracy, voiceId, isSending, handlePlayVoice]);

    // Change mood
    const handleMoodChange = useCallback((mood) => {
        dispatch(setTranslationMood(mood));
    }, [dispatch]);

    // Auto-send effect
    useEffect(() => {
        if (autoSendTranslation && translationText && webSocketService.isConnected()) {
            // Debounce auto-send to avoid spamming
            const timeout = setTimeout(() => {
                webSocketService.sendTranslation(translationText, accuracy);
            }, 1000);

            return () => clearTimeout(timeout);
        }
    }, [translationText, accuracy, autoSendTranslation]);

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
                    newHeight = Math.max(300, resizeStartPos.current.height + deltaY);
                }
                if (resizeEdge?.includes('top')) {
                    newHeight = Math.max(300, resizeStartPos.current.height - deltaY);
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

    if (!showFloatingTranslation) return null;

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
            <div className="w-full h-full assistant-body rounded-2xl flex flex-col overflow-hidden">
                {/* Header */}
                <div
                    className="w-full flex items-center justify-between !p-4 border-b border-white/10 cursor-grab active:cursor-grabbing"
                    onMouseDown={handleDragStart}
                >
                    <div className="flex items-center gap-2">
                        <p className="!text-xs font-medium text-white">Real-time Translation</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Accuracy Badge */}
                        <div className="!px-2 !py-1 bg-white/10 rounded">
                            <p className="!text-xxs font-medium text-white/70">Accuracy: <span className="font-bold text-white">{accuracy}%</span></p>
                        </div>

                        {/* Play Voice Button */}
                        <div
                            className={`cursor-pointer rounded p-1.5 transition-colors ${
                                isPlaying ? 'bg-primary' : 'hover:bg-white/20'
                            } ${!translationText ? 'opacity-50 cursor-not-allowed' : ''}`}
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
                    <p className="text-white text-4xl font-bold leading-relaxed break-words text-center">
                        {translationText || "Start signing to see translation..."}
                    </p>
                </div>

                {/* Footer Controls */}
                <div className="w-full !p-4 border-t border-white/10 flex items-center justify-between">
                    {/* Left side - Mood selector */}
                    <div className="flex items-center gap-2">
                        <p className="!text-xxs text-white/50">Mood:</p>
                        <div className="flex items-center gap-1">
                            {MOODS.map((mood) => (
                                <button
                                    key={mood.id}
                                    onClick={() => handleMoodChange(mood.id)}
                                    className={`!px-2 !py-1 rounded text-xs transition-colors ${
                                        translationMood === mood.id
                                            ? 'bg-primary text-white'
                                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                                    }`}
                                >
                                    {mood.emoji} {mood.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right side - Controls */}
                    <div className="flex items-center gap-3">
                        {/* Clear/Retry Button */}
                        <button
                            onClick={handleClearTranslation}
                            className="flex items-center gap-1.5 !px-3 !py-1.5 bg-white/10 hover:bg-white/20 rounded transition-colors"
                            title="Clear translation"
                        >
                            <RotateCcw size={14} className="text-white/70" />
                            <span className="!text-xxs text-white/70">Clear</span>
                        </button>

                        {/* Auto-send Toggle */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <span className="!text-xxs text-white/50">Auto-send</span>
                            <div
                                onClick={handleToggleAutoSend}
                                className={`w-10 h-5 rounded-full transition-colors relative ${
                                    autoSendTranslation ? 'bg-primary' : 'bg-white/20'
                                }`}
                            >
                                <div
                                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                                        autoSendTranslation ? 'translate-x-5' : 'translate-x-0.5'
                                    }`}
                                />
                            </div>
                        </label>

                        {/* Send Button */}
                        <button
                            onClick={handleSendTranslation}
                            disabled={!translationText || isSending}
                            className={`flex items-center gap-1.5 !px-3 !py-1.5 rounded transition-colors ${
                                translationText && !isSending
                                    ? 'bg-primary hover:bg-primary/80 text-white'
                                    : 'bg-white/10 text-white/30 cursor-not-allowed'
                            }`}
                            title="Send translation"
                        >
                            {isSending ? (
                                <Loader2 size={14} className="animate-spin" />
                            ) : (
                                <Send size={14} />
                            )}
                            <span className="!text-xxs">Send</span>
                        </button>
                    </div>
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
