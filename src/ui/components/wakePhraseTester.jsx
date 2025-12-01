import React, { useState, useEffect, useRef } from 'react';
import { Mic } from 'lucide-react';
import { Button } from './button';

export const WakePhraseTester = ({ onPhraseCapture, onReset, savedPhrase: externalSavedPhrase }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [savedPhrase, setSavedPhrase] = useState(externalSavedPhrase || '');
    const [animatedWords, setAnimatedWords] = useState([]);
    const [transcript, setTranscript] = useState('');
    const [browserSupported, setBrowserSupported] = useState(true);
    const recognitionRef = useRef(null);

    // Check browser support on mount
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setBrowserSupported(false);
        }
    }, []);

    useEffect(() => {
        if (externalSavedPhrase !== undefined) {
            setSavedPhrase(externalSavedPhrase);
        }
    }, [externalSavedPhrase]);

    useEffect(() => {
        if (transcript) {
            const words = transcript.split(' ').filter(w => w.trim());
            setAnimatedWords(words);
        }
    }, [transcript]);

    if (!browserSupported) {
        return (
            <div className="flex flex-col bg-main-gray w-full !mt-4 h-fit rounded-xl flex justify-between gap-2 !p-4">
                <div>
                    <h2 className="text-sm font-bold !mb-1">Browser not supported</h2>
                    <p className="text-text">Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.</p>
                </div>
            </div>
        );
    }

    const handleStart = async () => {
        try {
            console.log('[WakePhraseTester] Starting listening...');
            setTranscript('');
            setAnimatedWords([]);
            setIsRecording(true);

            // Request microphone permissions
            await navigator.mediaDevices.getUserMedia({ audio: true })
                .then(() => console.log('[WakePhraseTester] Microphone access granted'))
                .catch(err => {
                    console.error('[WakePhraseTester] Microphone access denied:', err);
                    throw new Error('Microphone access denied');
                });

            // Initialize native Web Speech API
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onresult = (event) => {
                let finalTranscript = '';
                let interimTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcriptPiece = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcriptPiece;
                    } else {
                        interimTranscript += transcriptPiece;
                    }
                }

                const combinedTranscript = finalTranscript || interimTranscript;
                setTranscript(combinedTranscript);
            };

            recognition.onerror = (event) => {
                console.error('[WakePhraseTester] Speech recognition error:', event.error);
                setIsRecording(false);
            };

            recognition.onend = () => {
                console.log('[WakePhraseTester] Speech recognition ended');
                if (isRecording) {
                    // Restart if still supposed to be recording
                    recognition.start();
                }
            };

            recognitionRef.current = recognition;
            recognition.start();
            console.log('[WakePhraseTester] Listening started successfully');
        } catch (error) {
            console.error('[WakePhraseTester] Error:', error);
            alert('Error starting speech recognition: ' + error.message);
            setIsRecording(false);
        }
    };

    const handleStop = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
            recognitionRef.current = null;
        }
        setIsRecording(false);

        if (transcript.trim()) {
            const phrase = transcript.trim();
            setSavedPhrase(phrase);
            if (onPhraseCapture) {
                onPhraseCapture(phrase);
            }
        }
    };

    const handleReset = () => {
        setSavedPhrase('');
        setTranscript('');
        setAnimatedWords([]);
        if (onReset) {
            onReset();
        }
    };

    return (
        <div className="flex flex-col bg-main-gray w-full !mt-4 h-fit rounded-xl flex justify-between gap-2 !p-4">
            <div>
                <h2 className="text-sm font-bold !mb-1">Test your chosen phrase</h2>
                <p className="text-text">Speak your chosen phrase - words appear in real-time</p>
            </div>

            <div className='w-full flex items-center justify-between'>
                <div className="bg-[#FFF9ED] border border-border rounded-2xl !p-2 flex w-[70%] items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                        {isRecording && <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />}

                        <div className="flex-1">
                            {animatedWords.length === 0 ? (
                                <p className="text-text/60">
                                    {isRecording ? 'Listening...' : 'Click "Test Phrase" to begin'}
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
                            if (isRecording) {
                                handleStop();
                            } else if (savedPhrase) {
                                handleReset();
                            } else {
                                handleStart();
                            }
                        }}
                        className={`w-auto ${isRecording ? 'bg-red-500' : ''}`}
                    >
                        {isRecording ? 'Stop Recording' : savedPhrase ? 'Reset Phrase' : 'Test Phrase'}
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
