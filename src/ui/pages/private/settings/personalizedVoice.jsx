import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input, WakePhraseTester } from "../../../components";
import { Play, Mic, Cloud, Cpu } from "lucide-react";
import { VOICES, playVoicePreview } from "../../../services/ttsService";
import { setSettings, updateSpeechToText } from "../../../redux/reducers/settingsReducer";

// Speech-to-Text model options
const STT_MODELS = [
    {
        id: 'vosk',
        name: 'Vosk (Offline)',
        description: 'Local processing, works without internet',
        icon: Cpu,
        isOnline: false,
    },
    {
        id: 'eden_ai_nova3',
        name: 'Nova 3 (Deepgram)',
        description: 'High accuracy, real-time cloud processing',
        icon: Cloud,
        isOnline: true,
    },
    {
        id: 'eden_ai_openai',
        name: 'OpenAI Whisper',
        description: 'State-of-the-art speech recognition',
        icon: Cloud,
        isOnline: true,
    },
];

const wakePhrases = [
    "Hey Kivoe",
    "Kivoe are you there",
    "Kivoe",
    "Kivoe assist me"
]

const PersonalizedVoice = () => {
    const dispatch = useDispatch();
    const settings = useSelector((state) => state.settings);
    const debounceTimerRef = useRef(null);

    const [selectedVoiceId, setSelectedVoiceId] = useState(settings?.voiceId || null);
    const [customWakePhrase, setCustomWakePhrase] = useState(settings?.customWakePhrase || "");
    const [selectedWakePhrase, setSelectedWakePhrase] = useState(settings?.wakePhrase || null);
    const [spokenWakePhrase, setSpokenWakePhrase] = useState(settings?.spokenWakePhrase || "");
    const [playingVoiceId, setPlayingVoiceId] = useState(null);
    const [selectedSttModel, setSelectedSttModel] = useState(settings?.speechToText?.model || 'vosk');

    // Sync local state with Redux on mount
    useEffect(() => {
        if (settings) {
            setSelectedVoiceId(settings.voiceId || null);
            setCustomWakePhrase(settings.customWakePhrase || "");
            setSelectedWakePhrase(settings.wakePhrase || null);
            setSpokenWakePhrase(settings.spokenWakePhrase || "");
            setSelectedSttModel(settings.speechToText?.model || 'vosk');
        }
    }, [settings]);

    // Cleanup debounce timer on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, []);

    const handleVoiceSelect = (voice) => {
        const newVoiceId = selectedVoiceId === voice.id ? null : voice.id;
        setSelectedVoiceId(newVoiceId);

        // Save to Redux
        dispatch(setSettings({
            ...settings,
            voiceId: newVoiceId,
            voiceName: voice.name,
            voiceDescription: voice.description,
        }));
    };

    const handleWakePhraseSelect = (phrase) => {
        const newPhrase = selectedWakePhrase === phrase ? null : phrase;
        setSelectedWakePhrase(newPhrase);

        // Save to Redux
        dispatch(setSettings({
            ...settings,
            wakePhrase: newPhrase,
            customWakePhrase: "", // Clear custom when selecting predefined
        }));

        // Clear custom input when selecting predefined phrase
        setCustomWakePhrase("");
    };

    const handleCustomWakePhraseChange = (e) => {
        const value = e.target.value;
        setCustomWakePhrase(value);

        // Clear selected predefined phrase when typing custom
        if (value) {
            setSelectedWakePhrase(null);
        }

        // Clear existing debounce timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // Set new debounce timer - save to Redux after 2 seconds
        debounceTimerRef.current = setTimeout(() => {
            dispatch(setSettings({
                ...settings,
                customWakePhrase: value,
                wakePhrase: null, // Clear predefined when using custom
            }));
            console.log('[Settings] Custom wake phrase saved to Redux:', value);
        }, 2000);
    };

    const handleSpokenPhraseCapture = (spokenPhrase) => {
        if (!spokenPhrase || !spokenPhrase.trim()) {
            return;
        }

        console.log('[Settings] Spoken phrase captured:', spokenPhrase);
        setSpokenWakePhrase(spokenPhrase);

        // Save spoken phrase to Redux, replacing any previous spoken phrase
        dispatch(setSettings({
            ...settings,
            spokenWakePhrase: spokenPhrase,
            // Clear other wake phrase selections when using spoken phrase
            customWakePhrase: "",
            wakePhrase: null,
        }));

        // Clear other selections
        setCustomWakePhrase("");
        setSelectedWakePhrase(null);
    };

    const handleResetSpokenPhrase = () => {
        console.log('[Settings] Resetting spoken phrase');
        setSpokenWakePhrase("");

        // Remove spoken phrase from Redux
        dispatch(setSettings({
            ...settings,
            spokenWakePhrase: "",
        }));
    };

    const handlePlayPreview = async (voice) => {
        try {
            setPlayingVoiceId(voice.id);
            const audio = await playVoicePreview(voice.id);
            audio.onended = () => setPlayingVoiceId(null);
        } catch (error) {
            console.error('[Settings] Preview error:', error);
            setPlayingVoiceId(null);
        }
    };

    const handleSttModelSelect = (model) => {
        setSelectedSttModel(model.id);
        dispatch(updateSpeechToText({ model: model.id }));
        console.log('[Settings] STT model selected:', model.id);
    };

    return (
        <div>
            <p className="text-xxs text-text">Kivoe AI Assistant - Keyboard shortcuts: Ctrl+K (Activate) | Ctrl+H (Hide/Show) | Esc (Cancel)</p>

            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">Choose your custom Wake Phrase</h6>
                    <Input
                        placeholder={"Type your Wake Phrase..."}
                        value={customWakePhrase}
                        onChange={handleCustomWakePhraseChange}
                    />
                </div>

                <div className="w-full flex flex-col !mt-3 gap-4">
                    {
                        wakePhrases.map((phrase, index) => (
                            <div
                                key={index}
                                onClick={() => handleWakePhraseSelect(phrase)}
                                className={`
                                    w-full rounded-xl !p-3 cursor-pointer transition-all duration-300 ease-in-out
                                    ${selectedWakePhrase === phrase
                                        ? '!bg-primary'
                                        : 'bg-main-gray hover:bg-primary'
                                    }
                                `}
                            >
                                <p>{phrase}</p>
                            </div>
                        ))
                    }
                </div>
            </section>

            <section className="w-full mt-4">
                <WakePhraseTester
                    onPhraseCapture={handleSpokenPhraseCapture}
                    onReset={handleResetSpokenPhrase}
                    savedPhrase={spokenWakePhrase}
                />
            </section>

            {/* Text-to-speech Voice Selection */}
            <section className="bg-main-gray w-full !mt-4 h-fit rounded-xl flex flex-col gap-2 !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-1">Text-to-speech Voice</h6>
                    <p className="text-xxs text-text">Select a voice and click play to preview</p>
                </div>

                <div className="w-full flex flex-col !mt-3 gap-3">
                    {VOICES.map((voice) => (
                        <div
                            key={voice.id}
                            onClick={() => handleVoiceSelect(voice)}
                            className={`
                                w-full rounded-xl !p-3 bg-main-gray cursor-pointer transition-all duration-300 ease-in-out
                                flex items-center justify-between gap-3
                                ${selectedVoiceId === voice.id
                                    ? '!bg-primary'
                                    : 'bg-main-gray border border-border hover:bg-primary'
                                }
                            `}
                        >
                            <div className="flex-1">
                                <p className="font-semibold text-white">{voice.name}</p>
                                <p className="!text-xxs text-white/60">{voice.description}</p>
                            </div>

                            <div
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handlePlayPreview(voice);
                                }}
                                className={`
                                    w-10 h-10 rounded-full flex items-center justify-center
                                    transition-colors
                                    ${playingVoiceId === voice.id
                                        ? 'bg-purple-500 text-white'
                                        : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                                    }
                                `}
                                disabled={playingVoiceId === voice.id}
                            >
                                <Play size={18} className="ml-0.5 text-black" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Speech-to-Text Model Selection */}
            <section className="bg-main-gray w-full !mt-4 h-fit rounded-xl flex flex-col gap-2 !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-1">Speech-to-Text Model</h6>
                    <p className="text-xxs text-text">Select the model for online call listening and transcription</p>
                </div>

                <div className="w-full flex flex-col !mt-3 gap-3">
                    {STT_MODELS.map((model) => {
                        const IconComponent = model.icon;
                        return (
                            <div
                                key={model.id}
                                onClick={() => handleSttModelSelect(model)}
                                className={`
                                    w-full rounded-xl !p-3 bg-main-gray cursor-pointer transition-all duration-300 ease-in-out
                                    flex items-center justify-between gap-3
                                    ${selectedSttModel === model.id
                                        ? '!bg-primary'
                                        : 'bg-main-gray border border-border hover:bg-primary'
                                    }
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`
                                        w-10 h-10 rounded-full flex items-center justify-center
                                        ${selectedSttModel === model.id
                                            ? 'bg-white/20'
                                            : 'bg-white/10'
                                        }
                                    `}>
                                        <IconComponent size={18} className="text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-white">{model.name}</p>
                                        <p className="!text-xxs text-white/60">{model.description}</p>
                                    </div>
                                </div>

                                {model.isOnline && (
                                    <div className="!px-2 !py-1 bg-blue-500/20 rounded">
                                        <p className="!text-xxs text-blue-400">Online</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {selectedSttModel !== 'vosk' && (
                    <div className="!mt-2 !p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <p className="!text-xxs text-yellow-400">
                            Online models require an internet connection and may have slight latency.
                            They offer higher accuracy for noisy environments.
                        </p>
                    </div>
                )}
            </section>

        </div>
    )
}

export default PersonalizedVoice
