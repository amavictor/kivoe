import { createModel } from 'vosk-browser';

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

        this.loadCachedModelInfo();
    }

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

    isModelLoaded(modelUrl) {
        return this.model !== null && this.currentModelUrl === modelUrl;
    }

    async loadModel(modelUrl = '/vosk-models/vosk-model-small-en-us-0.15.tar.gz', onProgress = null) {
        try {
            if (this.isModelLoaded(modelUrl)) {
                console.log('[VoskService] Model already loaded from cache');
                if (onProgress) {
                    onProgress(100, 'Using cached model');
                }
                return { success: true, cached: true };
            }

            console.log('[VoskService] Loading model from:', modelUrl);
            this.onProgressCallback = onProgress;

            if (this.onProgressCallback) {
                this.onProgressCallback(0, 'Loading model (cached if available)...');
            }

            this.model = await createModel(modelUrl);
            this.currentModelUrl = modelUrl;

            if (this.onProgressCallback) {
                this.onProgressCallback(100, 'Model loaded');
            }

            console.log('[VoskService] Model loaded successfully');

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

    async initialize(modelUrl = '/vosk-models/vosk-model-small-en-us-0.15.tar.gz', onProgress = null) {
        try {
            if (this.isModelLoaded(modelUrl)) {
                console.log('[VoskService] Model already loaded from cache');
                if (onProgress) {
                    onProgress(100, 'Using cached model');
                }
                return { success: true, cached: true };
            }

            console.log('[VoskService] Initializing model from:', modelUrl);
            this.onProgressCallback = onProgress;

            if (this.onProgressCallback) {
                this.onProgressCallback(0, 'Loading model (cached if available)...');
            }

            this.model = await createModel(modelUrl);
            this.currentModelUrl = modelUrl;

            if (this.onProgressCallback) {
                this.onProgressCallback(90, 'Initializing recognizer...');
            }

            console.log('[VoskService] Model loaded successfully');

            this.saveCachedModelInfo(modelUrl);

            this.recognizer = new this.model.KaldiRecognizer(16000);
            this.recognizer.setWords(true);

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
            this.mediaStream = await navigator.mediaDevices.getUserMedia({
                video: false,
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    channelCount: 1,
                    sampleRate: 16000
                }
            });

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

            this.recognizerNode = this.audioContext.createScriptProcessor(4096, 1, 1);

            this.sourceNode = this.audioContext.createMediaStreamSource(this.mediaStream);

            let recognizerReady = false;

            setTimeout(() => {
                recognizerReady = true;
                console.log('[VoskService] Recognizer ready to accept audio');
            }, 100);

            this.recognizerNode.onaudioprocess = (event) => {
                try {
                    if (this.recognizer && this.isListening && recognizerReady) {
                        this.recognizer.acceptWaveform(event.inputBuffer);
                    }
                } catch (error) {
                    console.error('[VoskService] acceptWaveform failed:', error);
                    if (this.onErrorCallback) {
                        this.onErrorCallback(error);
                    }
                }
            };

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

    async stopListening() {
        if (!this.isListening) {
            console.warn('[VoskService] Not currently listening');
            return;
        }

        try {
            this.isListening = false;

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

    isCurrentlyListening() {
        return this.isListening;
    }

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

export const voskService = new VoskService();
export default voskService;
