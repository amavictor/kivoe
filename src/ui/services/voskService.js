/**
 * Vosk Speech Recognition Service (Browser Side)
 * Handles real-time speech-to-text using Vosk in the browser
 * Uses browser caching (IndexedDB) for model persistence
 */

import { createModel } from 'vosk-browser';

// Model cache key for localStorage
const MODEL_CACHE_KEY = 'vosk_model_cache_info';

class VoskService {
    constructor() {
        this.model = null;
        this.recognizer = null;
        this.audioContext = null;
        this.mediaStream = null;
        this.recognizerNode = null;
        this.sourceNode = null;
        this.isListening = false;
        this.onResultCallback = null;
        this.onPartialCallback = null;
        this.onErrorCallback = null;
        this.onProgressCallback = null;
        this.currentModelUrl = null;

        // Load cached model info on startup
        this.loadCachedModelInfo();
    }

    /**
     * Load cached model info from localStorage
     */
    loadCachedModelInfo() {
        try {
            const cached = localStorage.getItem(MODEL_CACHE_KEY);
            if (cached) {
                const modelInfo = JSON.parse(cached);
                console.log('[VoskService] Found cached model info:', modelInfo);
                this.currentModelUrl = modelInfo.url;
            }
        } catch (error) {
            console.error('[VoskService] Error loading cached model info:', error);
        }
    }

    /**
     * Save model info to localStorage for cache tracking
     */
    saveCachedModelInfo(modelUrl) {
        try {
            const modelInfo = {
                url: modelUrl,
                timestamp: new Date().toISOString(),
                name: modelUrl.split('/').pop()
            };
            localStorage.setItem(MODEL_CACHE_KEY, JSON.stringify(modelInfo));
            console.log('[VoskService] Cached model info saved');
        } catch (error) {
            console.error('[VoskService] Error saving cached model info:', error);
        }
    }

    /**
     * Check if a model is already initialized
     */
    isModelLoaded(modelUrl) {
        return this.model !== null && this.currentModelUrl === modelUrl;
    }

    /**
     * Load Vosk model (for dual-stream use)
     * @param {string} modelUrl - URL to the Vosk model
     * @param {Function} onProgress - Progress callback (progress: 0-100)
     */
    async loadModel(modelUrl = '/vosk-models/vosk-model-small-en-us-0.15.tar.gz', onProgress = null) {
        try {
            // Check if model is already loaded
            if (this.isModelLoaded(modelUrl)) {
                console.log('[VoskService] Model already loaded from cache');
                if (onProgress) {
                    onProgress(100, 'Using cached model');
                }
                return { success: true, cached: true };
            }

            console.log('[VoskService] Loading model from:', modelUrl);
            this.onProgressCallback = onProgress;

            // Report initial progress
            if (this.onProgressCallback) {
                this.onProgressCallback(0, 'Loading model (cached if available)...');
            }

            // Load the model - vosk-browser uses IndexedDB cache automatically
            this.model = await createModel(modelUrl);
            this.currentModelUrl = modelUrl;

            if (this.onProgressCallback) {
                this.onProgressCallback(100, 'Model loaded');
            }

            console.log('[VoskService] Model loaded successfully');

            // Save model info to localStorage for tracking
            this.saveCachedModelInfo(modelUrl);

            return { success: true, cached: false };
        } catch (error) {
            console.error('[VoskService] Model loading error:', error);
            if (this.onErrorCallback) {
                this.onErrorCallback(error);
            }
            throw error;
        }
    }

    /**
     * Create a new recognizer instance (for dual-stream use)
     * @param {number} sampleRate - Sample rate (default: 16000)
     * @returns {Object} Recognizer instance
     */
    async createRecognizer(sampleRate = 16000) {
        if (!this.model) {
            throw new Error('Model not loaded. Call loadModel() first.');
        }

        try {
            console.log('[VoskService] Creating recognizer with sample rate:', sampleRate);
            const recognizer = new this.model.KaldiRecognizer(sampleRate);
            recognizer.setWords(true);
            return recognizer;
        } catch (error) {
            console.error('[VoskService] Error creating recognizer:', error);
            throw error;
        }
    }

    /**
     * Initialize Vosk model
     * @param {string} modelUrl - URL to the Vosk model
     * @param {Function} onProgress - Progress callback (progress: 0-100)
     */
    async initialize(modelUrl = '/vosk-models/vosk-model-small-en-us-0.15.tar.gz', onProgress = null) {
        try {
            // Check if model is already loaded
            if (this.isModelLoaded(modelUrl)) {
                console.log('[VoskService] Model already loaded from cache');
                if (onProgress) {
                    onProgress(100, 'Using cached model');
                }
                return { success: true, cached: true };
            }

            console.log('[VoskService] Initializing model from:', modelUrl);
            this.onProgressCallback = onProgress;

            // Report initial progress
            if (this.onProgressCallback) {
                this.onProgressCallback(0, 'Loading model (cached if available)...');
            }

            // Load the model - vosk-browser uses IndexedDB cache automatically
            // If the model was previously loaded, it will load from IndexedDB
            this.model = await createModel(modelUrl);
            this.currentModelUrl = modelUrl;

            if (this.onProgressCallback) {
                this.onProgressCallback(90, 'Initializing recognizer...');
            }

            console.log('[VoskService] Model loaded successfully');

            // Save model info to localStorage for tracking
            this.saveCachedModelInfo(modelUrl);

            // Create recognizer with 16kHz sample rate (required parameter)
            this.recognizer = new this.model.KaldiRecognizer(16000);
            this.recognizer.setWords(true);

            // Set up result handlers
            this.recognizer.on('result', (message) => {
                console.log('[VoskService] Result:', message);
                if (this.onResultCallback) {
                    this.onResultCallback(message.result);
                }
            });

            this.recognizer.on('partialresult', (message) => {
                console.log('[VoskService] Partial result:', message);
                if (this.onPartialCallback) {
                    this.onPartialCallback(message.result);
                }
            });

            if (this.onProgressCallback) {
                this.onProgressCallback(100, 'Ready');
            }

            console.log('[VoskService] Recognizer created');

            return { success: true, cached: false };
        } catch (error) {
            console.error('[VoskService] Initialization error:', error);
            if (this.onErrorCallback) {
                this.onErrorCallback(error);
            }
            throw error;
        }
    }

    /**
     * Start listening to microphone
     * @param {Object} callbacks - Callback functions for results
     */
    async startListening({ onResult, onPartial, onError }) {
        if (this.isListening) {
            console.warn('[VoskService] Already listening');
            return;
        }

        if (!this.model || !this.recognizer) {
            throw new Error('Model not initialized. Call initialize() first.');
        }

        this.onResultCallback = onResult;
        this.onPartialCallback = onPartial;
        this.onErrorCallback = onError;

        try {
            // Request microphone access
            this.mediaStream = await navigator.mediaDevices.getUserMedia({
                video: false,
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    channelCount: 1,
                    sampleRate: 16000
                }
            });

            // Create audio context
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

            // Create ScriptProcessorNode (as per vosk-browser documentation)
            // 4096 is the buffer size, 1 input channel, 1 output channel
            this.recognizerNode = this.audioContext.createScriptProcessor(4096, 1, 1);

            // Set up audio source (but don't connect yet)
            this.sourceNode = this.audioContext.createMediaStreamSource(this.mediaStream);

            // Flag to track recognizer readiness
            let recognizerReady = false;

            // Give recognizer a moment to fully initialize
            setTimeout(() => {
                recognizerReady = true;
                console.log('[VoskService] Recognizer ready to accept audio');
            }, 100);

            // Process audio data
            this.recognizerNode.onaudioprocess = (event) => {
                try {
                    if (this.recognizer && this.isListening && recognizerReady) {
                        // vosk-browser expects AudioBuffer from event.inputBuffer
                        this.recognizer.acceptWaveform(event.inputBuffer);
                    }
                } catch (error) {
                    console.error('[VoskService] acceptWaveform failed:', error);
                    if (this.onErrorCallback) {
                        this.onErrorCallback(error);
                    }
                }
            };

            // Connect audio graph
            this.sourceNode.connect(this.recognizerNode);
            this.recognizerNode.connect(this.audioContext.destination);

            this.isListening = true;
            console.log('[VoskService] Started listening');

            return { success: true };
        } catch (error) {
            console.error('[VoskService] Error starting listening:', error);
            if (this.onErrorCallback) {
                this.onErrorCallback(error);
            }
            throw error;
        }
    }

    /**
     * Stop listening
     */
    async stopListening() {
        if (!this.isListening) {
            console.warn('[VoskService] Not currently listening');
            return;
        }

        try {
            this.isListening = false;

            // Disconnect and clean up audio nodes
            if (this.recognizerNode) {
                this.recognizerNode.onaudioprocess = null;
                this.recognizerNode.disconnect();
                this.recognizerNode = null;
            }

            if (this.sourceNode) {
                this.sourceNode.disconnect();
                this.sourceNode = null;
            }

            if (this.audioContext) {
                await this.audioContext.close();
                this.audioContext = null;
            }

            if (this.mediaStream) {
                this.mediaStream.getTracks().forEach(track => track.stop());
                this.mediaStream = null;
            }

            console.log('[VoskService] Stopped listening');

            return { success: true };
        } catch (error) {
            console.error('[VoskService] Error stopping listening:', error);
            throw error;
        }
    }

    /**
     * Check if currently listening
     */
    isCurrentlyListening() {
        return this.isListening;
    }

    /**
     * Clean up resources
     */
    async cleanup() {
        if (this.isListening) {
            await this.stopListening();
        }

        if (this.recognizer) {
            this.recognizer.remove();
            this.recognizer = null;
        }

        if (this.model) {
            this.model.terminate();
            this.model = null;
        }

        this.onResultCallback = null;
        this.onPartialCallback = null;
        this.onErrorCallback = null;

        console.log('[VoskService] Cleaned up');
    }
}

// Export singleton instance
export const voskService = new VoskService();
export default voskService;
