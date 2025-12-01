import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input, WakePhraseTester } from "../../../components";
import { Play } from "lucide-react";
import { VOICES, playVoicePreview } from "../../../services/ttsService";
import { setSettings } from "../../../redux/reducers/settingsReducer";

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

    // Sync local state with Redux on mount
    useEffect(() => {
        if (settings) {
            setSelectedVoiceId(settings.voiceId || null);
            setCustomWakePhrase(settings.customWakePhrase || "");
            setSelectedWakePhrase(settings.wakePhrase || null);
            setSpokenWakePhrase(settings.spokenWakePhrase || "");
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

        </div>
    )
}

export default PersonalizedVoice
