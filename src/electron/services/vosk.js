/**
 * Vosk Speech Recognition Service
 * Provides real-time speech-to-text using Vosk offline recognition
 */

import path from 'path';
import fs from 'fs';

// Model configuration - Using largest available model for best accuracy
const MODEL_NAME = 'vosk-model-en-us-0.42-gigaspeech';
const MODEL_BASE_PATH = path.join(process.cwd(), 'public', 'vosk-models');

/**
 * Get the path to the Vosk model
 * @returns {string} Path to the model directory
 */
export const getModelPath = () => {
    const modelPath = path.join(MODEL_BASE_PATH, MODEL_NAME);

    // Check if model exists
    if (!fs.existsSync(modelPath)) {
        console.error(`[Vosk] Model not found at: ${modelPath}`);
        console.error('[Vosk] Please download the model using: npm run download-vosk-model');
        return null;
    }

    return modelPath;
};

/**
 * Check if Vosk model is available
 * @returns {boolean} Whether model is available
 */
export const isModelAvailable = () => {
    const modelPath = getModelPath();
    return modelPath !== null && fs.existsSync(modelPath);
};

/**
 * Get model info
 * @returns {Object} Model information
 */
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
