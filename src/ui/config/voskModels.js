/**
 * Vosk Model Configuration
 * Defines available models and their specifications
 *
 * ⚠️  BROWSER MEMORY LIMITATIONS:
 * --------------------------------
 * Browsers have strict memory limits (typically 2-4GB). Vosk models are loaded entirely
 * into memory, so:
 *   ✅ SMALL model (40MB) - Works perfectly in all browsers
 *   ❌ MEDIUM model (1.8GB) - Causes "Array buffer allocation failed" error
 *   ❌ LARGE model (2.3GB) - Causes "Array buffer allocation failed" error
 *
 * For better accuracy with large models, consider:
 *   1. Using Electron's main process (Node.js) instead of renderer
 *   2. Using a server-side API for speech recognition
 *   3. Using cloud services (Google Speech-to-Text, AWS Transcribe, etc.)
 *
 * CACHING STRATEGY:
 * -----------------
 * 1. Browser Cache (IndexedDB): vosk-browser automatically caches downloaded models
 *    in IndexedDB. Once a model is loaded, subsequent loads are instant from cache.
 *
 * 2. Session Cache: VoskService singleton pattern ensures the model stays in memory
 *    during the app session. No re-initialization needed when navigating between pages.
 *
 * 3. LocalStorage Tracking: Model metadata is stored in localStorage to track which
 *    model is loaded and when, enabling smart cache management.
 *
 * USAGE ACROSS PAGES:
 * -------------------
 * The model is loaded once and persists across all pages in your app automatically.
 * When you navigate to a different page that uses Vosk, it will:
 *   - Check if the model is already loaded in memory (instant)
 *   - If not in memory, load from IndexedDB cache (very fast)
 *   - Only download if cache is empty (first time only)
 *
 * SWITCHING MODELS (Advanced):
 * ----------------------------
 * To use a different model (e.g., in Electron main process):
 *   import { VOSK_MODELS } from '../config/voskModels';
 *   useVosk({ modelUrl: VOSK_MODELS.MEDIUM.url })
 */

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

// Default model to use - SMALL is the only browser-compatible option
export const DEFAULT_MODEL = VOSK_MODELS.SMALL;

/**
 * Get model configuration by name
 * @param {string} modelName - Name of the model (SMALL, MEDIUM, LARGE)
 * @returns {Object} Model configuration
 */
export const getModelConfig = (modelName = 'MEDIUM') => {
    return VOSK_MODELS[modelName] || DEFAULT_MODEL;
};

/**
 * Get all available models
 * @returns {Array} Array of model configurations
 */
export const getAllModels = () => {
    return Object.entries(VOSK_MODELS).map(([key, config]) => ({
        key,
        ...config
    }));
};
