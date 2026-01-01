import { useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Mic, User, Trash2, Cloud, Cpu } from "lucide-react";
import { clearTranscript } from "../redux/reducers/assistantReducer";

// STT Model display names
const STT_MODEL_NAMES = {
    'vosk': { name: 'Vosk', icon: Cpu, isOnline: false },
    'eden_ai_nova3': { name: 'Nova 3', icon: Cloud, isOnline: true },
    'eden_ai_openai': { name: 'OpenAI', icon: Cloud, isOnline: true },
};

export const AssistantTranscript = () => {
    const dispatch = useDispatch();
    const { transcriptMessages, isTranscribing, transcriptionStatus } = useSelector((state) => state.assistant);
    const { speechToText } = useSelector((state) => state.settings);
    const messagesEndRef = useRef(null);

    // Get current STT model info
    const currentModel = STT_MODEL_NAMES[speechToText?.model] || STT_MODEL_NAMES['vosk'];

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [transcriptMessages]);

    const handleClearTranscript = () => {
        if (window.confirm('Clear all transcript messages?')) {
            dispatch(clearTranscript());
        }
    };

    const getStatusText = () => {
        switch (transcriptionStatus) {
            case 'loading_model':
                return 'Loading speech recognition model...';
            case 'starting_mic':
                return 'Starting microphone...';
            case 'starting_system_audio':
                return 'Starting system audio capture...';
            case 'initializing_audio':
                return 'Initializing audio processing...';
            case 'active':
                return 'Listening...';
            case 'error':
                return 'Transcription error';
            default:
                return '';
        }
    };

    return (
        <div className="w-full flex flex-col gap-4">
            {isTranscribing && (
                <div className="w-full flex items-center justify-between !p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="animate-pulse w-2 h-2 bg-red-500 rounded-full"></div>
                            <p className="!text-xxs text-white/70">{getStatusText()}</p>
                        </div>
                        {/* STT Model Indicator */}
                        <div className={`flex items-center gap-1.5 !px-2 !py-1 rounded ${currentModel.isOnline ? 'bg-blue-500/20' : 'bg-green-500/20'}`}>
                            <currentModel.icon size={10} className={currentModel.isOnline ? 'text-blue-400' : 'text-green-400'} />
                            <p className={`!text-xxs font-medium ${currentModel.isOnline ? 'text-blue-400' : 'text-green-400'}`}>
                                {currentModel.name}
                            </p>
                        </div>
                    </div>
                    {transcriptMessages.length > 0 && (
                        <div
                            className="flex items-center gap-1 !p-1.5 rounded cursor-pointer hover:bg-white/10 transition-colors"
                            onClick={handleClearTranscript}
                        >
                            <Trash2 size={12} className="text-white/70" />
                            <p className="!text-xxs text-white/70">Clear</p>
                        </div>
                    )}
                </div>
            )}

            {transcriptMessages.length === 0 ? (
                <div className="w-full flex flex-col items-center justify-center !py-12 text-center">
                    <div className="!mb-4 w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                        <Mic size={32} className="text-white/30" />
                    </div>
                    <p className="!text-sm text-white/50">No conversation yet</p>
                    <p className="!text-xxs text-white/30 !mt-2">
                        {isTranscribing
                            ? 'Start speaking to begin transcription'
                            : 'Click "Listen" to start transcription'}
                    </p>
                </div>
            ) : (
                <div className="w-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent max-h-[50vh]">
                    {transcriptMessages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`!mb-3 flex ${msg.source === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`flex items-start gap-2 max-w-[85%] ${msg.source === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                            >
                                <div
                                    className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                                        msg.source === 'user'
                                            ? 'bg-primary'
                                            : 'bg-white/10'
                                    }`}
                                >
                                    {msg.source === 'user' ? (
                                        <User size={14} className="text-white" />
                                    ) : (
                                        <Mic size={14} className="text-white/70" />
                                    )}
                                </div>

                                <div className="flex flex-col gap-1">
                                    <div
                                        className={`!px-3 !py-2 rounded-lg ${
                                            msg.source === 'user'
                                                ? 'bg-primary/20 border border-primary/30'
                                                : 'bg-white/5 border border-white/10'
                                        } ${msg.isPartial ? 'opacity-70' : ''}`}
                                    >
                                        <p className="!text-xs text-white leading-relaxed break-words">
                                            {msg.text}
                                        </p>
                                    </div>
                                    <p className={`!text-xxs text-white/30 ${msg.source === 'user' ? 'text-right' : 'text-left'}`}>
                                        {new Date(msg.timestamp).toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                        {msg.isPartial && ' • typing...'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            )}
        </div>
    );
};