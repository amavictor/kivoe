import { request } from '../utils/network';

export const VOICES = [
    {
        id: 'EXAVITQu4vr4xnSDxMaL',
        name: 'Ava',
        description: 'Subtle, calm and soothing',
    },
    {
        id: '2EiwWnXFnvU5JabPnv8n',
        name: 'John',
        description: 'Affirmative, confident',
    },
    {
        id: 'pNInz6obpgDQGcFmaJgB',
        name: 'David',
        description: 'Warm and friendly',
    },
    {
        id: 'ThT5KcBeYPX3keUQqHPh',
        name: 'Nancy',
        description: 'Professional and clear',
    },
    {
        id: 'IKne3meq5aSn9XLyUdCD',
        name: 'Lucas',
        description: 'Energetic and upbeat',
    },
];

export const initializeElevenLabsKey = async () => {
    const apiKey = 'sk_ab4fc718218db68538f180a64f99055f335570d54eee5195';

    if (window.electron?.cookies) {
        await window.electron.cookies.set({
            url: 'http://localhost',
            name: 'elevenlabs_api_key',
            value: apiKey,
            expirationDate: Math.floor(Date.now() / 1000) + (365 * 24 * 60 * 60),
        });
    }
};

export const getVoices = async () => {
    try {
        const response = await request(
            {
                method: 'GET',
                url: '/voices',
            },
            'ELEVENLABS'
        );
        return response.voices || [];
    } catch (error) {
        console.error('[TTS] Error fetching voices:', error);
        throw error;
    }
};

export const generateSpeech = async (voiceId, text, options = {}) => {
    try {
        const {
            modelId = 'eleven_turbo_v2_5',
            stability = 0.5,
            similarityBoost = 0.75,
            style = 0.0,
            useSpeakerBoost = true,
        } = options;

        const response = await request(
            {
                method: 'POST',
                url: `/text-to-speech/${voiceId}`,
                data: {
                    text,
                    model_id: modelId,
                    voice_settings: {
                        stability,
                        similarity_boost: similarityBoost,
                        style,
                        use_speaker_boost: useSpeakerBoost,
                    },
                },
                responseType: 'blob',
            },
            'ELEVENLABS'
        );

        return response;
    } catch (error) {
        console.error('[TTS] Error generating speech:', error);
        throw error;
    }
};

export const playVoicePreview = async (voiceId) => {
    const previewText = "Hi there, I am ready to assist you and help you get started with your day!";

    const audioBlob = await generateSpeech(voiceId, previewText);
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);

    audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
    };

    await audio.play();
    return audio;
};

initializeElevenLabsKey().catch(err =>
    console.error('[TTS] Failed to initialize API key:', err)
);
