import path from 'path';
import fs from 'fs';

const MODEL_NAME = 'vosk-model-en-us-0.42-gigaspeech';
const MODEL_BASE_PATH = path.join(process.cwd(), 'public', 'vosk-models');

export const getModelPath = () => {
    const modelPath = path.join(MODEL_BASE_PATH, MODEL_NAME);

    if (!fs.existsSync(modelPath)) {
        console.error(`[Vosk] Model not found at: ${modelPath}`);
        console.error('[Vosk] Please download the model using: npm run download-vosk-model');
        return null;
    }

    return modelPath;
};

export const isModelAvailable = () => {
    const modelPath = getModelPath();
    return modelPath !== null && fs.existsSync(modelPath);
};

export const getModelInfo = () => {
    return {
        name: MODEL_NAME,
        path: getModelPath(),
        available: isModelAvailable(),
        size: '2.3GB',
        language: 'en-US',
        description: 'Largest English model (Gigaspeech) for highest accuracy speech recognition'
    };
};
