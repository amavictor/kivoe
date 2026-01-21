import { useState, useRef, useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Monitor, Paperclip, Pause, Podcast } from "lucide-react";
import { streamQuery } from "../services/edenai-service";
import { parseAIResponse } from "../utils/responseParser";
import { Dropdown } from "./dropdown";
import { AssistantBodyHeader } from "./assistantBodyHeader";
import { AssistantTranscript } from "./assitantTranscript";
import { AssistantSubHeaderContent } from "./assistantSubHeaderContent";
import { ChatView } from "./chatView";
import { AssitnatTrackingControl } from "./assitnatTrackingControl";
import { SignLanguageRecognition } from "./signLanguageRecognition";
import { setCurrentView } from "../redux/reducers/assistantReducer";
import { useDualStreamTranscription } from "../hooks/useDualStreamTranscription";

export const AssistantBody = () => {
    const dispatch = useDispatch();
    const { currentView, listening, transcriptMessages } = useSelector((state) => state.assistant);

    useDualStreamTranscription();

    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [useScreenshot, setUseScreenshot] = useState(false);
    const [selectedModel, setSelectedModel] = useState('openai/gpt-4o');
    const [attachedFile, setAttachedFile] = useState(null);
    const [currentSuggestions, setCurrentSuggestions] = useState([]);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const modelOptions = [
        { label: 'GPT-5', value: 'openai/gpt-5' },
        { label: 'Claude Opus 4.5', value: 'anthropic/claude-opus-4-5-20251101' },
        { label: 'Claude Opus 4', value: 'anthropic/claude-opus-4-20250514' },
        { label: 'Claude Sonnet 4', value: 'anthropic/claude-sonnet-4-20250514' },
        { label: 'GPT-4.5 Preview', value: 'openai/gpt-4.5-preview' },
        { label: 'GPT-4.1', value: 'openai/gpt-4.1' },
        { label: 'GPT-4o', value: 'openai/gpt-4o' },
        { label: 'Claude 3.7 Sonnet', value: 'anthropic/claude-3-7-sonnet-20250219' },
        { label: 'Claude 3.5 Sonnet', value: 'anthropic/claude-3-5-sonnet-20241022' },
        { label: 'Gemini 2.0 Flash', value: 'google/gemini-2.0-flash-001' },
        { label: 'Gemini 1.5 Pro', value: 'google/gemini-1.5-pro' },
    ];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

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

    const toggleScreenCapture = useCallback(() => {
        setUseScreenshot(prev => !prev);
    }, []);

    const handleFileAttachment = useCallback(() => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    }, []);

    const handleFileSelect = useCallback((e) => {
        const file = e.target.files?.[0];
        if (file) {
            setAttachedFile({
                name: file.name,
                type: file.type,
                file: file
            });
        }
    }, []);

    const handleRemoveFile = useCallback(() => {
        setAttachedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }, []);

    const handleSubmit = useCallback(async (e) => {
        e?.preventDefault();

        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        let screenshot = null;

        if (useScreenshot && window.electron?.captureScreen) {
            try {
                const result = await window.electron.captureScreen();
                console.log(result, "result of capture")

                screenshot = result?.dataURL || null;
            } catch (error) {
                console.error('Failed to capture screen:', error);
            }
        }

        const file = attachedFile ? attachedFile.file : null;

        console.log('file', file);

        const fileToSend = file || screenshot;

        setMessages(prev => [...prev, {
            role: 'user',
            content: userMessage,
            hasScreenshot: !!screenshot,
            hasFile: !!attachedFile,
            fileName: attachedFile?.name,
            timestamp: Date.now()
        }]);

        setInput("");
        setIsLoading(true);
        setCurrentSuggestions([]);

        try {
            const previousHistory = messages.map(msg => ({
                role: msg.role,
                message: msg.content
            }));

            let contextMessage = userMessage;
            if (listening && transcriptMessages.length > 0) {
                const transcriptContext = transcriptMessages
                    .filter(msg => !msg.isPartial)
                    .map(msg => `[${msg.source === 'user' ? 'Me' : 'Interviewer'}]: ${msg.text}`)
                    .join('\n');

                contextMessage = `I am currently in a meeting. Here is the live transcript:\n\n${transcriptContext}\n\n---\n\nMy question: ${userMessage}`;
            }

            const response = await streamQuery(
                contextMessage,
                fileToSend,
                {
                    providers: selectedModel,
                    temperature: 0.7,
                    maxTokens: 2000,
                    previousHistory: previousHistory,
                }
            );


            console.log(response, "api responssesss")

            const { message: messageContent, suggestions } = parseAIResponse(response);

            if (messageContent) {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: messageContent,
                    timestamp: Date.now()
                }]);

                setCurrentSuggestions(suggestions);
            }
        } catch (error) {
            console.error('Error sending query:', error);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Error: ${error.message || 'Failed to get response'}`,
                timestamp: Date.now(),
                isError: true
            }]);
        } finally {
            setIsLoading(false);
            setAttachedFile(null);
            setUseScreenshot(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    }, [input, isLoading, useScreenshot, attachedFile, messages, selectedModel]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const handleSuggestionClick = useCallback(async (suggestion) => {
        if (isLoading) return;

        switch (suggestion.action) {
            case 'followup_query': {
                const query = suggestion.payload?.query;
                if (!query || !query.trim()) return;

                const userMessage = query.trim();
                let screenshot = null;

                if (useScreenshot && window.electron?.captureScreen) {
                    try {
                        const result = await window.electron.captureScreen();
                        screenshot = result?.dataURL || null;
                    } catch (error) {
                        console.error('Failed to capture screen:', error);
                    }
                }

                const file = attachedFile ? attachedFile.file : null;
                const fileToSend = file || screenshot;

                setMessages(prev => [...prev, {
                    role: 'user',
                    content: userMessage,
                    hasScreenshot: !!screenshot,
                    hasFile: !!attachedFile,
                    fileName: attachedFile?.name,
                    timestamp: Date.now()
                }]);

                setInput("");
                setIsLoading(true);
                setCurrentSuggestions([]);

                try {
                    const previousHistory = messages.map(msg => ({
                        role: msg.role,
                        message: msg.content
                    }));

                    const response = await streamQuery(
                        userMessage,
                        fileToSend,
                        {
                            providers: selectedModel,
                            temperature: 0.7,
                            maxTokens: 2000,
                            previousHistory: previousHistory,
                        }
                    );

                    console.log(response, "api responssesss")

                    const { message: messageContent, suggestions } = parseAIResponse(response);

                    if (messageContent) {
                        setMessages(prev => [...prev, {
                            role: 'assistant',
                            content: messageContent,
                            timestamp: Date.now()
                        }]);

                        setCurrentSuggestions(suggestions);
                    }
                } catch (error) {
                    console.error('Error sending query:', error);
                    setMessages(prev => [...prev, {
                        role: 'assistant',
                        content: `Error: ${error.message || 'Failed to get response'}`,
                        timestamp: Date.now(),
                        isError: true
                    }]);
                } finally {
                    setIsLoading(false);
                    setAttachedFile(null);
                    setUseScreenshot(false);
                    if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                    }
                }
                break;
            }

            case 'open_app': {
                console.log('Open app action:', suggestion.payload);
                break;
            }

            case 'run_command': {
                console.log('Run command action:', suggestion.payload);
                break;
            }

            default:
                console.warn('Unknown suggestion action:', suggestion.action);
        }
    }, [isLoading, useScreenshot, attachedFile, messages, selectedModel, fileInputRef]);

    const handleViewTranscript = () => {
        dispatch(setCurrentView("transcript"));
    };

    const ListenMode = () => {
        return (
            <div className="w-full flex justify-between items-center">
                <div className="flex items-center gap-2 assistant-item cursor-pointer hover:opacity-80 transition-opacity">
                    <Pause size={12} />
                    <p className="!text-xxs">Kivoe is listening...</p>
                </div>

                <div
                    className="flex items-center gap-2 assistant-item cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={handleViewTranscript}
                >
                    <p className="!text-xxs">View transcript</p>
                    <Podcast size={12} />
                </div>
            </div>
        )
    }

    return (
        <div
            className="relative pointer-events-auto"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="w-full assistant-body !p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <AssistantBodyHeader>
                        {listening && <ListenMode />}
                    </AssistantBodyHeader>
                </div>

                <div
                    className="w-full transition-all duration-300 ease-in-out"
                    style={{
                        opacity: currentView === "chat" ? 1 : 0,
                        transform: currentView === "chat" ? "translateX(0)" : "translateX(-20px)",
                        display: currentView === "chat" ? "block" : "none"
                    }}
                >
                    <ChatView
                        messages={messages}
                        input={input}
                        setInput={setInput}
                        isLoading={isLoading}
                        currentSuggestions={currentSuggestions}
                        attachedFile={attachedFile}
                        handleSubmit={handleSubmit}
                        handleKeyDown={handleKeyDown}
                        handleSuggestionClick={handleSuggestionClick}
                        handleRemoveFile={handleRemoveFile}
                        messagesEndRef={messagesEndRef}
                    />
                </div>

                <div
                    className="w-full transition-all duration-300 ease-in-out"
                    style={{
                        opacity: currentView === "transcript" ? 1 : 0,
                        transform: currentView === "transcript" ? "translateX(0)" : "translateX(-20px)",
                        display: currentView === "transcript" ? "block" : "none"
                    }}
                >
                    <AssistantTranscript />
                </div>

                <div
                    className="w-full transition-all duration-300 ease-in-out flex flex-col gap-4"
                    style={{
                        opacity: currentView === "translate" ? 1 : 0,
                        transform: currentView === "translate" ? "translateX(0)" : "translateX(-20px)",
                        display: currentView === "translate" ? "flex" : "none"
                    }}
                >
                    <SignLanguageRecognition />
                    <AssistantSubHeaderContent />
                    <AssitnatTrackingControl />
                </div>
            </div>

            {currentView === "chat" && (
                <div className="w-full flex items-center justify-center gap-2 !mt-4 pointer-events-auto">
                    <Dropdown
                        options={modelOptions}
                        value={selectedModel}
                        onChange={setSelectedModel}
                        disabled={isLoading}
                    />

                    <div
                        className="flex items-center gap-2 bg-black/25 backdrop-blur-md !px-3 !py-1.5 rounded-lg cursor-pointer hover:bg-white/20 transition-colors shadow-lg pointer-events-auto"
                        onClick={toggleScreenCapture}
                    >
                        <Monitor size={14} className={useScreenshot ? 'text-blue-400' : 'text-white/70'} />
                        <p className="!text-xxs font-medium text-white">{useScreenshot ? 'Screen enabled' : 'Use screen'}</p>
                    </div>

                    <div
                        className="flex items-center gap-2 bg-black/25 backdrop-blur-md !px-3 !py-1.5 rounded-lg cursor-pointer hover:bg-white/20 transition-colors shadow-lg pointer-events-auto"
                        onClick={handleFileAttachment}
                    >
                        <Paperclip size={14} className={attachedFile ? 'text-blue-400' : 'text-white/70'} />
                        <p className="!text-xxs font-medium text-white">{attachedFile ? 'File attached' : 'Attach file'}</p>
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleFileSelect}
                        title="Only image files are supported (PNG, JPG, GIF, WebP)"
                    />
                </div>
            )}
        </div>
    );
};
