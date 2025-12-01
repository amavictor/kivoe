import { useRef } from "react";
import { Monitor, Paperclip, X } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { Input } from "./input";
import { SuggestionBar } from "./suggestionBar";

export const ChatView = ({
    messages,
    input,
    setInput,
    isLoading,
    currentSuggestions,
    attachedFile,
    handleSubmit,
    handleKeyDown,
    handleSuggestionClick,
    handleRemoveFile,
    messagesEndRef
}) => {
    return (
        <>
            {messages.length > 0 ? (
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
            ) : null}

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
        </>
    );
};
