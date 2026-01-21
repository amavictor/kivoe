export const VOSK_MODELS = {
    SMALL: {
        name: 'Small (Browser Optimized)',
        url: '/vosk-models/vosk-model-small-en-us-0.15.tar.gz',
        size: '40MB',
        accuracy: 'Good',
        speed: 'Very Fast',
        description: 'Browser-optimized model with good accuracy',
        recommended: 'BROWSER USE - Best for web applications',
        browserCompatible: true
    },
    MEDIUM: {
        name: 'Medium (Server Only)',
        url: '/vosk-models/vosk-model-en-us-0.22.tar.gz',
        size: '1.8GB',
        accuracy: 'High',
        speed: 'Fast',
        description: 'High accuracy model - TOO LARGE FOR BROWSER',
        recommended: 'Server-side/Desktop applications only',
        browserCompatible: false,
        note: 'Will cause "Array buffer allocation failed" in browsers'
    },
    LARGE: {
        name: 'Large (Server Only)',
        url: '/vosk-models/vosk-model-en-us-0.42-gigaspeech.tar.gz',
        size: '2.3GB',
        accuracy: 'Highest',
        speed: 'Moderate',
        description: 'Highest accuracy - TOO LARGE FOR BROWSER',
        recommended: 'Server-side/Desktop applications only',
        browserCompatible: false,
        note: 'Will cause "Array buffer allocation failed" in browsers'
    }
};

export const DEFAULT_MODEL = VOSK_MODELS.SMALL;

export const getModelConfig = (modelName = 'MEDIUM') => {
    return VOSK_MODELS[modelName] || DEFAULT_MODEL;
};

export const getAllModels = () => {
    return Object.entries(VOSK_MODELS).map(([key, config]) => ({
        key,
        ...config
    }));
};
