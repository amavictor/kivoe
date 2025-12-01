import { useState, useRef, useCallback, useEffect } from "react";
import { Monitor, Paperclip, X } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { streamQuery } from "../services/edenai-service";
import { parseAIResponse } from "../utils/responseParser";
import { Input } from "./input";
import { Dropdown } from "./dropdown";
import { SuggestionBar } from "./suggestionBar";

export const AssistantBody = () => {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [useScreenshot, setUseScreenshot] = useState(false);
    const [selectedModel, setSelectedModel] = useState('openai/gpt-4o');
    const [attachedFile, setAttachedFile] = useState(null);
    const [currentSuggestions, setCurrentSuggestions] = useState([]);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    // Available AI models from Eden AI
    const modelOptions = [
        { label: 'GPT-4o', value: 'openai/gpt-4o' },
        { label: 'GPT-4 Turbo', value: 'openai/gpt-4-turbo' },
        { label: 'GPT-4', value: 'openai/gpt-4' },
        { label: 'GPT-3.5 Turbo', value: 'openai/gpt-3.5-turbo' },
        { label: 'Claude 3.5 Sonnet', value: 'anthropic/claude-3-5-sonnet-20241022' },
        { label: 'Claude 3 Opus', value: 'anthropic/claude-3-opus' },
        { label: 'Claude 3 Sonnet', value: 'anthropic/claude-3-sonnet' },
        { label: 'Gemini 2.0 Flash', value: 'google/gemini-2.0-flash-001' },
        { label: 'Gemini 1.5 Pro', value: 'google/gemini-1.5-pro' },
        { label: 'Gemini 1.5 Flash', value: 'google/gemini-1.5-flash' },
    ];

    // Auto-scroll to bottom when messages update
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Electron mouse event handlers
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

    // Toggle screen capture state (doesn't capture immediately)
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
            // Store the File object directly
            setAttachedFile({
                name: file.name,
                type: file.type,
                file: file // Store the actual File object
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

        // Capture screen programmatically if useScreenshot is enabled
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


        // Determine which file to send (priority: attached file > screenshot)
        // Screenshot remains as base64, attached file is File object
        const fileToSend = file || screenshot;

        // Add user message to chat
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
        setCurrentSuggestions([]); // Clear suggestions when starting new query

        try {
            // Build conversation history for Eden AI
            // Format: [{ role: 'user', message: '...' }, { role: 'assistant', message: '...' }]
            const previousHistory = messages.map(msg => ({
                role: msg.role,
                message: msg.content
            }));

            // Get complete response from Eden AI with selected model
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

            // Parse response to extract message and suggestions
            const { message: messageContent, suggestions } = parseAIResponse(response);

            // Add AI response to messages (without suggestions)
            if (messageContent) {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: messageContent,
                    timestamp: Date.now()
                }]);

                // Update current suggestions to display above input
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
            // Clear attachments after sending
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
                // Automatically send the suggested query
                const query = suggestion.payload?.query;
                if (!query || !query.trim()) return;

                const userMessage = query.trim();
                let screenshot = null;

                // Capture screen programmatically if useScreenshot is enabled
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

                // Add user message to chat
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
                setCurrentSuggestions([]); // Clear suggestions when starting new query

                try {
                    // Build conversation history for Eden AI
                    const previousHistory = messages.map(msg => ({
                        role: msg.role,
                        message: msg.content
                    }));

                    // Get complete response from Eden AI with selected model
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

                    // Parse response to extract message and suggestions
                    const { message: messageContent, suggestions } = parseAIResponse(response);

                    // Add AI response to messages (without suggestions)
                    if (messageContent) {
                        setMessages(prev => [...prev, {
                            role: 'assistant',
                            content: messageContent,
                            timestamp: Date.now()
                        }]);

                        // Update current suggestions to display above input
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
                    // Clear attachments after sending
                    setAttachedFile(null);
                    setUseScreenshot(false);
                    if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                    }
                }
                break;
            }

            case 'open_app': {
                // Handle opening an app (requires IPC)
                console.log('Open app action:', suggestion.payload);
                // TODO: Implement IPC handler for opening apps
                break;
            }

            case 'run_command': {
                // Handle running a command (requires IPC)
                console.log('Run command action:', suggestion.payload);
                // TODO: Implement IPC handler for running commands
                break;
            }

            default:
                console.warn('Unknown suggestion action:', suggestion.action);
        }
    }, [isLoading, useScreenshot, attachedFile, messages, selectedModel, fileInputRef]);

    return (
        <div
            className="relative pointer-events-auto"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="w-full assistant-body !p-4 flex flex-col gap-4">
                {/* Messages Area */}
                {
                    messages.length > 0 ?
                        <div
                            className={`w-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent assistant-messages-container pointer-events-auto ${messages.length > 0 ? 'assistant-messages-container--has-messages' : ''
                                }`}
                        >
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`!mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}
                                >
                                    <div
                                        className={`inline-block !p-2 rounded-lg max-w-[80%] ${msg.role === 'user'
                                            ? 'bg-black/20 text-white'
                                            : msg.isError
                                                ? 'bg-red-600/20 text-red-400'
                                                : 'bg-white/10 text-white'
                                            }`}
                                    >
                                        {(msg.hasScreenshot || msg.hasFile) && (
                                            <div className="text-xs text-white/50 !mb-1 flex items-center gap-1">
                                                {msg.hasScreenshot && (
                                                    <>
                                                        <Monitor size={12} />
                                                        <span>with screenshot</span>
                                                    </>
                                                )}
                                                {msg.hasFile && (
                                                    <>
                                                        <Paperclip size={12} />
                                                        <span>{msg.fileName}</span>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                        {msg.role === 'assistant' ? (
                                            <div className="prose prose-invert prose-sm max-w-none markdown-viewer !px-3 !py-2">
                                                <ReactMarkdown rehypePlugins={[rehypeHighlight]} remarkPlugins={[remarkGfm]}>
                                                    {msg.content}
                                                </ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p className="text-sm whitespace-pre-wrap !p-2 !text-xxs">{msg.content}</p>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {isLoading && (
                                <div className="!mb-4 text-left">
                                    <p className="shimmer-text">kivoe is thinking...</p>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>
                        : null
                }

                {/* Suggestions Bar - appears above input */}
                <div className="w-full">
                    {currentSuggestions.length > 0 && (
                        <>
                            <p className="!text-xxs !text-white/50 !mb-2">Suggested actions</p>
                            <div className="w-full pointer-events-auto h-8">
                                <SuggestionBar
                                    suggestions={currentSuggestions}
                                    onSuggestionClick={handleSuggestionClick}
                                    disabled={isLoading}
                                />
                            </div>
                        </>

                    )}
                </div>


                {/* Input Area */}
                <div className="w-full flex gap-2 pointer-events-auto">
                    <div className="flex-1 pointer-events-auto">
                        <Input
                            name="assistantInput"
                            placeholder="Ask Kivoe anything..."
                            disabled={isLoading}
                            value={input}
                            onValueChange={(value) => setInput(value)}
                            onKeyDown={handleKeyDown}
                            multiline={true}
                            maxHeight={100}
                        />
                    </div>
                </div>

                {/* Attached file indicator */}
                {attachedFile && (
                    <div className="w-full flex items-center justify-between bg-white/10 backdrop-blur-md !px-3 !py-2 rounded-lg pointer-events-auto">
                        <div className="flex items-center gap-2">
                            <Paperclip size={14} className="text-blue-400" />
                            <p className="!text-xxs font-medium text-white">{attachedFile.name}</p>
                        </div>
                        <div
                            className="cursor-pointer hover:bg-white/20 rounded p-1 transition-colors"
                            onClick={handleRemoveFile}
                        >
                            <X size={14} className="text-white/70" />
                        </div>
                    </div>
                )}
            </div>

            {/* Controls: Model Dropdown, Use Screen, Attach File */}
            <div className="w-full flex items-center justify-center gap-2 !mt-4 pointer-events-auto">
                {/* Model Dropdown */}
                <Dropdown
                    options={modelOptions}
                    value={selectedModel}
                    onChange={setSelectedModel}
                    disabled={isLoading}
                />

                {/* Use Screen Toggle */}
                <div
                    className="flex items-center gap-2 bg-black/25  backdrop-blur-md !px-3 !py-1.5 rounded-lg cursor-pointer hover:bg-white/20 transition-colors shadow-lg pointer-events-auto"
                    onClick={toggleScreenCapture}
                >
                    <Monitor size={14} className={useScreenshot ? 'text-blue-400' : 'text-white/70'} />
                    <p className="!text-xxs font-medium text-white">{useScreenshot ? 'Screen enabled' : 'Use screen'}</p>
                </div>

                {/* Attach File Button */}
                <div
                    className="flex items-center gap-2 bg-black/25 backdrop-blur-md !px-3 !py-1.5 rounded-lg cursor-pointer hover:bg-white/20 transition-colors shadow-lg pointer-events-auto"
                    onClick={handleFileAttachment}
                >
                    <Paperclip size={14} className={attachedFile ? 'text-blue-400' : 'text-white/70'} />
                    <p className="!text-xxs font-medium text-white">{attachedFile ? 'File attached' : 'Attach file'}</p>
                </div>

                {/* Hidden file input - only images supported */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileSelect}
                    title="Only image files are supported (PNG, JPG, GIF, WebP)"
                />
            </div>

        </div>
    );
};
