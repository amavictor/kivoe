import React, { useState, useEffect } from 'react';
import { Mic, Loader } from 'lucide-react';
import { Button } from './button';
import { ProgressBar } from './progressBar';
import { useVosk } from '../hooks/useVosk';

export const WakePhraseTester = ({ onPhraseCapture, onReset, savedPhrase: externalSavedPhrase }) => {
    const [savedPhrase, setSavedPhrase] = useState(externalSavedPhrase || '');
    const [animatedWords, setAnimatedWords] = useState([]);

    const {
        isInitialized,
        isListening,
        isLoading,
        transcript,
        partialTranscript,
        error,
        startListening,
        stopListening,
        resetTranscript
    } = useVosk({ autoInitialize: true });


    // Sync external saved phrase
    useEffect(() => {
        if (externalSavedPhrase !== undefined) {
            setSavedPhrase(externalSavedPhrase);
        }
    }, [externalSavedPhrase]);

    // Update animated words from transcript
    useEffect(() => {
        const combinedTranscript = transcript + (partialTranscript ? ' ' + partialTranscript : '');
        console.log(transcript, "oya now")

        if (combinedTranscript) {
            const words = combinedTranscript.split(' ').filter(w => w.trim());
            setAnimatedWords(words);
        }
    }, [transcript, partialTranscript]);

    const handleStart = async () => {
        try {
            console.log('[WakePhraseTester] Starting Vosk listening...');
            setAnimatedWords([]);
            resetTranscript();
            await startListening();
        } catch (err) {
            console.error('[WakePhraseTester] Error:', err);
            alert('Error starting speech recognition: ' + (err.message || 'Unknown error'));
        }
    };

    const handleStop = async () => {
        try {
            await stopListening();

            if (transcript.trim()) {
                const phrase = transcript.trim();
                setSavedPhrase(phrase);
                if (onPhraseCapture) {
                    onPhraseCapture(phrase);
                }
            }
        } catch (err) {
            console.error('[WakePhraseTester] Error stopping:', err);
        }
    };

    const handleReset = () => {
        setSavedPhrase('');
        setAnimatedWords([]);
        resetTranscript();
        if (onReset) {
            onReset();
        }
    };

    // Show error state
    if (error) {
        return (
            <div className="flex flex-col bg-main-gray w-full !mt-4 h-fit rounded-xl flex justify-between gap-2 !p-4">
                <div>
                    <h2 className="text-sm font-bold !mb-1 text-red-500">Speech Recognition Error</h2>
                    <p className="text-text">{error}</p>
                    <p className="text-xs text-text/60 !mt-2">
                        Please ensure the Vosk model is downloaded. Check console for details.
                    </p>
                </div>
            </div>
        );
    }

    // Show loading state
    if (isLoading) {
        return (
            <div className="flex flex-col bg-main-gray w-full !mt-4 h-fit rounded-xl gap-4 !p-4">
                <div className="flex items-center gap-3">
                    <Loader className="animate-spin" size={20} />
                    <div className="flex-1">
                        <h2 className="text-sm font-bold !mb-1">Loading Vosk Model...</h2>
                        <p className="text-text text-sm">Initializing speech recognition engine</p>
                    </div>
                </div>
                {/* <ProgressBar
                    progress={loadingProgress}
                    label={loadingStatus || 'Loading...'}
                /> */}
            </div>
        );
    }

    return (
        <div className="flex flex-col bg-main-gray w-full !mt-4 h-fit rounded-xl flex justify-between gap-2 !p-4">
            <div>
                <h2 className="text-sm font-bold !mb-1">Test your chosen phrase</h2>
                <p className="text-text">
                    {isInitialized
                        ? 'Speak your chosen phrase - words appear in real-time (Powered by Vosk)'
                        : 'Initializing Vosk speech recognition...'}
                </p>
            </div>

            <div className='w-full flex items-center justify-between'>
                <div className="bg-[#FFF9ED] border border-border rounded-2xl !p-2 flex w-[70%] items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                        {isListening && <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />}

                        <div className="flex-1">
                            {animatedWords.length === 0 ? (
                                <p className="text-text/60">
                                    {isListening ? 'Listening...' : 'Click "Test Phrase" to begin'}
                                </p>
                            ) : (
                                <p className="text-text text-lg leading-relaxed">
                                    {animatedWords.map((word, index) => (
                                        <span key={`${word}-${index}`} className="inline animate-in fade-in slide-in-from-bottom-1 duration-150">
                                            {word}{' '}
                                        </span>
                                    ))}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Mic size={20} className="text-icon" />
                    </div>
                </div>

                <div className="w-39">
                    <Button
                        onClick={() => {
                            if (isListening) {
                                handleStop();
                            } else if (savedPhrase) {
                                handleReset();
                            } else {
                                handleStart();
                            }
                        }}
                        className={`w-auto ${isListening ? 'bg-red-500' : ''}`}
                        disabled={!isInitialized && !isLoading}
                    >
                        {isListening ? 'Stop Recording' : savedPhrase ? 'Reset Phrase' : 'Test Phrase'}
                    </Button>
                </div>
            </div>

            {savedPhrase && (
                <div className="!p-4 bg-main-gray rounded-xl">
                    <p className="text-xs mb-1 font-bold">Saved wake phrase:</p>
                    <p className="">{savedPhrase}</p>
                </div>
            )}
        </div>
    );
};
