import { EDENAI_ENDPOINTS, buildAsyncGetEndpoint } from '../utils/urls';
import { getEdenAIToken } from '../utils/edenaiToken';

/**
 * Eden AI Speech-to-Text Service
 * Provides online speech-to-text using Nova 3 and OpenAI providers
 */

// STT Provider options
export const STT_PROVIDERS = {
    NOVA3: 'deepgram',  // Deepgram Nova-3
    OPENAI: 'openai',   // OpenAI Whisper
};

// Provider display names for UI
export const STT_PROVIDER_NAMES = {
    [STT_PROVIDERS.NOVA3]: 'Nova 3 (Deepgram)',
    [STT_PROVIDERS.OPENAI]: 'OpenAI Whisper',
};

class EdenAISttService {
    constructor() {
        this.isProcessing = false;
        this.audioChunks = [];
        this.processingInterval = null;
        this.pendingJobs = new Map(); // Track async jobs
        this.onTranscriptUpdate = null;
        this.onError = null;
        this.provider = STT_PROVIDERS.NOVA3;
        this.language = 'en';
        this.mediaRecorder = null;
        this.audioContext = null;
        this.PROCESSING_INTERVAL = 3000; // Send audio every 3 seconds for batching
        this.POLL_INTERVAL = 500; // Poll every 500ms for results
    }

    /**
     * Start the STT service
     * @param {Object} options - Configuration options
     */
    async start({ provider = STT_PROVIDERS.NOVA3, language = 'en', onTranscriptUpdate, onError }) {
        if (this.isProcessing) {
            console.log('[EdenAI STT] Already processing');
            return;
        }

        this.provider = provider;
        this.language = language;
        this.onTranscriptUpdate = onTranscriptUpdate;
        this.onError = onError;
        this.audioChunks = [];

        try {
            // Get microphone access
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    channelCount: 1,
                    sampleRate: 16000
                }
            });

            // Create MediaRecorder to capture audio
            this.mediaRecorder = new MediaRecorder(stream, {
                mimeType: this._getSupportedMimeType()
            });

            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.audioChunks.push(event.data);
                }
            };

            this.mediaRecorder.onerror = (error) => {
                console.error('[EdenAI STT] MediaRecorder error:', error);
                this.onError?.(error);
            };

            // Start recording in chunks
            this.mediaRecorder.start(1000); // Collect data every 1 second
            this.isProcessing = true;

            // Start processing interval
            this.processingInterval = setInterval(() => {
                this._processAudioChunks();
            }, this.PROCESSING_INTERVAL);

            console.log('[EdenAI STT] Started with provider:', provider);
        } catch (error) {
            console.error('[EdenAI STT] Failed to start:', error);
            this.onError?.(error);
            throw error;
        }
    }

    /**
     * Stop the STT service
     */
    stop() {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
            this.mediaRecorder.stop();
            this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
        }

        if (this.processingInterval) {
            clearInterval(this.processingInterval);
            this.processingInterval = null;
        }

        // Clear pending jobs
        this.pendingJobs.clear();
        this.audioChunks = [];
        this.isProcessing = false;
        this.mediaRecorder = null;

        console.log('[EdenAI STT] Stopped');
    }

    /**
     * Process accumulated audio chunks
     */
    async _processAudioChunks() {
        if (this.audioChunks.length === 0) {
            return;
        }

        const chunksToProcess = [...this.audioChunks];
        this.audioChunks = []; // Clear for next batch

        try {
            // Combine chunks into a single blob
            const audioBlob = new Blob(chunksToProcess, { type: this._getSupportedMimeType() });

            // Convert to base64
            const base64Audio = await this._blobToBase64(audioBlob);

            // Send to Eden AI
            const jobId = await this._sendToEdenAI(base64Audio);

            if (jobId) {
                // Start polling for this job
                this._pollForResult(jobId);
            }
        } catch (error) {
            console.error('[EdenAI STT] Error processing chunks:', error);
            this.onError?.(error);
        }
    }

    /**
     * Send audio to Eden AI async endpoint
     */
    async _sendToEdenAI(base64Audio) {
        const token = getEdenAIToken();
        if (!token) {
            throw new Error('Eden AI token not found');
        }

        try {
            const response = await fetch(EDENAI_ENDPOINTS.SPEECH_TO_TEXT, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    providers: this.provider,
                    language: this.language,
                    file: base64Audio,
                    file_type: this._getFileExtension(),
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData?.detail || `Eden AI STT request failed: ${response.status}`);
            }

            const data = await response.json();
            console.log('[EdenAI STT] Job submitted:', data);

            // Return the public_id for polling
            return data.public_id;
        } catch (error) {
            console.error('[EdenAI STT] Error sending to Eden AI:', error);
            throw error;
        }
    }

    /**
     * Poll for async job result
     */
    async _pollForResult(jobId) {
        if (this.pendingJobs.has(jobId)) {
            return; // Already polling this job
        }

        this.pendingJobs.set(jobId, true);

        const pollEndpoint = buildAsyncGetEndpoint('audio', 'speech_to_text_async', jobId);
        const token = getEdenAIToken();

        const poll = async () => {
            if (!this.isProcessing || !this.pendingJobs.has(jobId)) {
                return; // Service stopped or job cancelled
            }

            try {
                const response = await fetch(pollEndpoint, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error(`Poll request failed: ${response.status}`);
                }

                const data = await response.json();

                if (data.status === 'finished') {
                    // Extract transcription from the provider
                    const providerData = data.results?.[this.provider];

                    if (providerData?.text) {
                        this.onTranscriptUpdate?.({
                            source: 'user',
                            text: providerData.text,
                            isPartial: false,
                            timestamp: Date.now(),
                            provider: this.provider
                        });
                    }

                    this.pendingJobs.delete(jobId);
                } else if (data.status === 'failed') {
                    console.error('[EdenAI STT] Job failed:', data);
                    this.pendingJobs.delete(jobId);
                } else {
                    // Still processing, poll again
                    setTimeout(poll, this.POLL_INTERVAL);
                }
            } catch (error) {
                console.error('[EdenAI STT] Poll error:', error);
                this.pendingJobs.delete(jobId);
            }
        };

        // Start polling
        poll();
    }

    /**
     * Convert blob to base64
     */
    _blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                // Get base64 string without the data URL prefix
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    /**
     * Get supported MIME type for MediaRecorder
     */
    _getSupportedMimeType() {
        const types = [
            'audio/webm;codecs=opus',
            'audio/webm',
            'audio/ogg;codecs=opus',
            'audio/mp4',
            'audio/wav'
        ];

        for (const type of types) {
            if (MediaRecorder.isTypeSupported(type)) {
                return type;
            }
        }

        return 'audio/webm'; // Fallback
    }

    /**
     * Get file extension based on MIME type
     */
    _getFileExtension() {
        const mimeType = this._getSupportedMimeType();
        if (mimeType.includes('webm')) return 'webm';
        if (mimeType.includes('ogg')) return 'ogg';
        if (mimeType.includes('mp4')) return 'mp4';
        if (mimeType.includes('wav')) return 'wav';
        return 'webm';
    }

    /**
     * Update provider on the fly
     */
    setProvider(provider) {
        this.provider = provider;
        console.log('[EdenAI STT] Provider updated to:', provider);
    }

    /**
     * Get current status
     */
    getStatus() {
        return {
            isProcessing: this.isProcessing,
            provider: this.provider,
            language: this.language,
            pendingJobs: this.pendingJobs.size,
            audioChunksBuffered: this.audioChunks.length
        };
    }
}

// Export singleton instance
export const edenaiSttService = new EdenAISttService();

// Export provider constants
export default {
    STT_PROVIDERS,
    STT_PROVIDER_NAMES,
    edenaiSttService
};
