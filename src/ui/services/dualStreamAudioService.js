import { voskService } from './voskService';
import { STT_PROVIDERS } from './edenaiSttService';

export const STT_MODE = {
    VOSK: 'vosk',
    EDEN_AI_NOVA3: 'eden_ai_nova3',
    EDEN_AI_OPENAI: 'eden_ai_openai',
};

class DualStreamAudioService {
    constructor() {
        this.micStream = null;
        this.systemStream = null;
        this.micRecognizer = null;
        this.systemRecognizer = null;
        this.audioContext = null;
        this.micProcessor = null;
        this.systemProcessor = null;
        this.isActive = false;


        this.sttMode = STT_MODE.VOSK;

        this.micLastSpeechTime = 0;
        this.systemLastSpeechTime = 0;
        this.micCurrentBuffer = '';
        this.systemCurrentBuffer = '';
        this.PAUSE_THRESHOLD = 2000;
        this.SPEECH_THRESHOLD = 0.01;

        this.edenAiMicRecorder = null;
        this.edenAiSystemRecorder = null;
        this.edenAiMicChunks = [];
        this.edenAiSystemChunks = [];
        this.edenAiProcessingInterval = null;
        this.EDEN_AI_BATCH_INTERVAL = 4000;
        this.currentProvider = null;

        this.onTranscriptUpdate = null;
        this.onError = null;
        this.onStatusChange = null;
    }

    async start({ onTranscriptUpdate, onError, onStatusChange, sttMode = STT_MODE.VOSK }) {
        if (this.isActive) {
            console.log('[DualStreamAudio] Already active');
            return;
        }

        this.onTranscriptUpdate = onTranscriptUpdate;
        this.onError = onError;
        this.onStatusChange = onStatusChange;
        this.sttMode = sttMode;

        console.log('='.repeat(50));
        console.log('[DualStreamAudio] STARTING TRANSCRIPTION');
        console.log('[DualStreamAudio] STT Mode:', sttMode);
        console.log('[DualStreamAudio] Is Vosk?', sttMode === STT_MODE.VOSK);
        console.log('[DualStreamAudio] Is Eden AI Nova3?', sttMode === STT_MODE.EDEN_AI_NOVA3);
        console.log('[DualStreamAudio] Is Eden AI OpenAI?', sttMode === STT_MODE.EDEN_AI_OPENAI);
        console.log('='.repeat(50));

        try {
            if (this.sttMode === STT_MODE.VOSK) {
                await this._startVoskTranscription();
            } else {
                await this._startEdenAITranscription();
            }

            this.isActive = true;
            this.onStatusChange?.('active');

            console.log('[DualStreamAudio] Successfully started dual-stream transcription');
        } catch (error) {
            console.error('[DualStreamAudio] Error starting:', error);
            this.onError?.(error);
            await this.stop();
            throw error;
        }
    }

    async _startVoskTranscription() {
        this.onStatusChange?.('loading_model');
        await voskService.loadModel();

        this.onStatusChange?.('starting_mic');
        await this._startMicrophoneStream();

        this.onStatusChange?.('starting_system_audio');
        await this._startSystemAudioStream();

        this.onStatusChange?.('initializing_audio');
        await this._setupAudioProcessing();
    }

    async _startEdenAITranscription() {
        const provider = this.sttMode === STT_MODE.EDEN_AI_NOVA3
            ? STT_PROVIDERS.NOVA3
            : STT_PROVIDERS.OPENAI;

        this.onStatusChange?.('starting_mic');
        await this._startMicrophoneStream();

        this.onStatusChange?.('starting_system_audio');
        await this._startSystemAudioStream();

        this.onStatusChange?.('initializing_audio');
        await this._setupEdenAIAudioProcessing(provider);
    }

    async _setupEdenAIAudioProcessing(provider) {
        this.currentProvider = provider;
        const mimeType = this._getSupportedMimeType();

        this.audioContext = new (window.AudioContext || window.webkitAudioContext)({
            sampleRate: 16000
        });

        if (this.micStream) {
            this.edenAiMicRecorder = new MediaRecorder(this.micStream, { mimeType });

            this.edenAiMicRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.edenAiMicChunks.push(event.data);
                }
            };

            this.edenAiMicRecorder.onerror = (error) => {
                console.error('[DualStreamAudio] Mic MediaRecorder error:', error);
            };

            this.edenAiMicRecorder.start(1000);
            console.log('[DualStreamAudio] Eden AI mic recorder started');
        }

        if (this.systemStream) {
            this.edenAiSystemRecorder = new MediaRecorder(this.systemStream, { mimeType });

            this.edenAiSystemRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.edenAiSystemChunks.push(event.data);
                }
            };

            this.edenAiSystemRecorder.onerror = (error) => {
                console.error('[DualStreamAudio] System MediaRecorder error:', error);
            };

            this.edenAiSystemRecorder.start(1000);
            console.log('[DualStreamAudio] Eden AI system recorder started');
        }

        this.edenAiProcessingInterval = setInterval(() => {
            this._processEdenAIMicChunks();
            this._processEdenAISystemChunks();
        }, this.EDEN_AI_BATCH_INTERVAL);

        console.log('[DualStreamAudio] Eden AI audio processing setup complete (separate streams)');
    }

    async _processEdenAIMicChunks() {
        if (this.edenAiMicChunks.length === 0) {
            console.log('[DualStreamAudio] No mic chunks to process');
            return;
        }

        const chunksToProcess = [...this.edenAiMicChunks];
        this.edenAiMicChunks = [];

        console.log(`[DualStreamAudio] Processing ${chunksToProcess.length} mic chunks for Eden AI (provider: ${this.currentProvider})`);

        try {
            const mimeType = this._getSupportedMimeType();
            const audioBlob = new Blob(chunksToProcess, { type: mimeType });
            console.log(`[DualStreamAudio] Mic audio blob size: ${audioBlob.size} bytes`);

            const base64Audio = await this._blobToBase64(audioBlob);

            const jobId = await this._sendToEdenAI(base64Audio, this.currentProvider);

            if (jobId) {
                console.log(`[DualStreamAudio] Mic job submitted: ${jobId}`);
                this._pollEdenAIResult(jobId, this.currentProvider, 'user');
            } else {
                console.error('[DualStreamAudio] Failed to submit mic audio job');
            }
        } catch (error) {
            console.error('[DualStreamAudio] Error processing Eden AI mic chunks:', error);
        }
    }

    async _processEdenAISystemChunks() {
        if (this.edenAiSystemChunks.length === 0) {
            return;
        }

        const chunksToProcess = [...this.edenAiSystemChunks];
        this.edenAiSystemChunks = [];

        console.log(`[DualStreamAudio] Processing ${chunksToProcess.length} system chunks for Eden AI`);

        try {
            const mimeType = this._getSupportedMimeType();
            const audioBlob = new Blob(chunksToProcess, { type: mimeType });
            console.log(`[DualStreamAudio] System audio blob size: ${audioBlob.size} bytes`);

            const base64Audio = await this._blobToBase64(audioBlob);

            const jobId = await this._sendToEdenAI(base64Audio, this.currentProvider);

            if (jobId) {
                console.log(`[DualStreamAudio] System job submitted: ${jobId}`);
                this._pollEdenAIResult(jobId, this.currentProvider, 'companion');
            }
        } catch (error) {
            console.error('[DualStreamAudio] Error processing Eden AI system chunks:', error);
        }
    }

    async _sendToEdenAI(base64Audio, provider) {
        const { getEdenAIToken } = await import('../utils/edenaiToken');
        const { EDENAI_ENDPOINTS } = await import('../utils/urls');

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
                    providers: provider,
                    language: 'en',
                    file: base64Audio,
                    file_type: this._getFileExtension(),
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData?.detail || `Eden AI STT request failed: ${response.status}`);
            }

            const data = await response.json();
            console.log('[DualStreamAudio] Eden AI job submitted:', data.public_id);
            return data.public_id;
        } catch (error) {
            console.error('[DualStreamAudio] Error sending to Eden AI:', error);
            return null;
        }
    }

    async _pollEdenAIResult(jobId, provider, source = 'user') {
        const { getEdenAIToken } = await import('../utils/edenaiToken');
        const { buildAsyncGetEndpoint } = await import('../utils/urls');

        const pollEndpoint = buildAsyncGetEndpoint('audio', 'speech_to_text_async', jobId);
        const token = getEdenAIToken();

        const poll = async () => {
            if (!this.isActive) return;

            try {
                const response = await fetch(pollEndpoint, {
                    method: 'GET',
                    headers: { 'Authorization': `Bearer ${token}` },
                });

                if (!response.ok) return;

                const data = await response.json();

                if (data.status === 'finished') {
                    const providerData = data.results?.[provider];
                    if (providerData?.text && providerData.text.trim()) {
                        console.log(`[DualStreamAudio] Eden AI ${source} transcript:`, providerData.text);
                        this.onTranscriptUpdate?.({
                            source,
                            text: providerData.text.trim(),
                            isPartial: false,
                            timestamp: Date.now(),
                            provider
                        });
                    }
                } else if (data.status === 'failed') {
                    console.error('[DualStreamAudio] Eden AI job failed:', data);
                } else {
                    setTimeout(poll, 500);
                }
            } catch (error) {
                console.error('[DualStreamAudio] Poll error:', error);
            }
        };

        poll();
    }

    _blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    _getSupportedMimeType() {
        const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4', 'audio/wav'];
        for (const type of types) {
            if (MediaRecorder.isTypeSupported(type)) return type;
        }
        return 'audio/webm';
    }

    _getFileExtension() {
        const mimeType = this._getSupportedMimeType();
        if (mimeType.includes('webm')) return 'webm';
        if (mimeType.includes('ogg')) return 'ogg';
        if (mimeType.includes('mp4')) return 'mp4';
        if (mimeType.includes('wav')) return 'wav';
        return 'webm';
    }

    async stop() {
        if (!this.isActive) return;

        console.log('[DualStreamAudio] Stopping transcription');

        if (this.edenAiProcessingInterval) {
            clearInterval(this.edenAiProcessingInterval);
            this.edenAiProcessingInterval = null;
        }

        if (this.edenAiMicRecorder && this.edenAiMicRecorder.state !== 'inactive') {
            this.edenAiMicRecorder.stop();
            this.edenAiMicRecorder = null;
        }

        if (this.edenAiSystemRecorder && this.edenAiSystemRecorder.state !== 'inactive') {
            this.edenAiSystemRecorder.stop();
            this.edenAiSystemRecorder = null;
        }

        this.edenAiMicChunks = [];
        this.edenAiSystemChunks = [];
        this.currentProvider = null;

        if (this.micProcessor) {
            this.micProcessor.onaudioprocess = null;
            this.micProcessor.disconnect();
            this.micProcessor = null;
        }

        if (this.systemProcessor) {
            this.systemProcessor.onaudioprocess = null;
            this.systemProcessor.disconnect();
            this.systemProcessor = null;
        }

        if (this.micStream) {
            this.micStream.getTracks().forEach(track => track.stop());
            this.micStream = null;
        }

        if (this.systemStream) {
            this.systemStream.getTracks().forEach(track => track.stop());
            this.systemStream = null;
        }

        if (this.audioContext) {
            await this.audioContext.close();
            this.audioContext = null;
        }

        if (this.micRecognizer) {
            try {
                this.micRecognizer.remove();
            } catch (e) {
                console.warn('[DualStreamAudio] Error removing mic recognizer:', e);
            }
            this.micRecognizer = null;
        }

        if (this.systemRecognizer) {
            try {
                this.systemRecognizer.remove();
            } catch (e) {
                console.warn('[DualStreamAudio] Error removing system recognizer:', e);
            }
            this.systemRecognizer = null;
        }

        this.isActive = false;
        this.onStatusChange?.('stopped');
    }

    async setSttMode(mode) {
        if (this.sttMode === mode) return;

        const wasActive = this.isActive;
        if (wasActive) {
            await this.stop();
        }

        this.sttMode = mode;
        console.log('[DualStreamAudio] STT mode changed to:', mode);

        if (wasActive) {
            await this.start({
                onTranscriptUpdate: this.onTranscriptUpdate,
                onError: this.onError,
                onStatusChange: this.onStatusChange,
                sttMode: mode
            });
        }
    }

    async _startMicrophoneStream() {
        try {
            this.micStream = await navigator.mediaDevices.getUserMedia({
                video: false,
                audio: {
                    echoCancellation: { ideal: true },
                    noiseSuppression: { ideal: true },
                    autoGainControl: { ideal: true },
                    googEchoCancellation: { ideal: true },
                    googAutoGainControl: { ideal: true },
                    googNoiseSuppression: { ideal: true },
                    googHighpassFilter: { ideal: true },
                    channelCount: 1,
                    sampleRate: 16000
                }
            });
            console.log('[DualStreamAudio] Microphone stream started with enhanced echo cancellation');
        } catch (error) {
            throw new Error(`Failed to access microphone: ${error.message}`);
        }
    }

    async _startSystemAudioStream() {
        try {
            if (!window.electron?.captureSystemAudio) {
                throw new Error('System audio capture not available. Electron IPC not found.');
            }

            const sourceId = await window.electron.captureSystemAudio();

            if (!sourceId) {
                throw new Error('No system audio source available. Screen Recording permission may be required.');
            }

            this.systemStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    mandatory: {
                        chromeMediaSource: 'desktop',
                        chromeMediaSourceId: sourceId
                    }
                },
                video: {
                    mandatory: {
                        chromeMediaSource: 'desktop',
                        chromeMediaSourceId: sourceId
                    }
                }
            });

            const videoTrack = this.systemStream.getVideoTracks()[0];
            if (videoTrack) {
                videoTrack.stop();
                this.systemStream.removeTrack(videoTrack);
            }

            console.log('[DualStreamAudio] System audio stream started');
        } catch (error) {
            throw new Error(`Failed to capture system audio: ${error.message}`);
        }
    }

    async _setupAudioProcessing() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)({
            sampleRate: 16000
        });

        this.micRecognizer = await voskService.createRecognizer();
        this.systemRecognizer = await voskService.createRecognizer();

        this.micRecognizer.on('partialresult', (message) => {
            const text = message.result?.partial?.trim();
            if (text && text !== this.micCurrentBuffer) {
                this.micCurrentBuffer = text;
                this.micLastSpeechTime = Date.now();

                this.onTranscriptUpdate?.({
                    source: 'user',
                    text,
                    isPartial: true,
                    timestamp: Date.now()
                });
            }
        });

        this.micRecognizer.on('result', (message) => {
            const text = message.result?.text?.trim();
            if (text) {
                this.onTranscriptUpdate?.({
                    source: 'user',
                    text,
                    isPartial: false,
                    timestamp: Date.now()
                });
                this.micCurrentBuffer = '';
            }
        });

        this.systemRecognizer.on('partialresult', (message) => {
            const text = message.result?.partial?.trim();
            if (text && text !== this.systemCurrentBuffer) {
                this.systemCurrentBuffer = text;
                this.systemLastSpeechTime = Date.now();

                this.onTranscriptUpdate?.({
                    source: 'companion',
                    text,
                    isPartial: true,
                    timestamp: Date.now()
                });
            }
        });

        this.systemRecognizer.on('result', (message) => {
            const text = message.result?.text?.trim();
            if (text) {
                this.onTranscriptUpdate?.({
                    source: 'companion',
                    text,
                    isPartial: false,
                    timestamp: Date.now()
                });
                this.systemCurrentBuffer = '';
            }
        });

        const micSource = this.audioContext.createMediaStreamSource(this.micStream);
        this.micProcessor = this.audioContext.createScriptProcessor(4096, 1, 1);

        this.micProcessor.onaudioprocess = (event) => {
            if (this.micRecognizer && this.isActive) {
                try {
                    this.micRecognizer.acceptWaveform(event.inputBuffer);
                } catch (error) {
                    console.error('[DualStreamAudio] Mic acceptWaveform error:', error);
                }
            }
        };

        micSource.connect(this.micProcessor);
        this.micProcessor.connect(this.audioContext.destination);

        const systemSource = this.audioContext.createMediaStreamSource(this.systemStream);
        this.systemProcessor = this.audioContext.createScriptProcessor(4096, 1, 1);

        this.systemProcessor.onaudioprocess = (event) => {
            if (this.systemRecognizer && this.isActive) {
                try {
                    this.systemRecognizer.acceptWaveform(event.inputBuffer);
                } catch (error) {
                    console.error('[DualStreamAudio] System acceptWaveform error:', error);
                }
            }
        };

        systemSource.connect(this.systemProcessor);
        this.systemProcessor.connect(this.audioContext.destination);

        console.log('[DualStreamAudio] Audio processing setup complete');
    }

    getStatus() {
        return {
            isActive: this.isActive,
            sttMode: this.sttMode,
            currentProvider: this.currentProvider,
            hasMicStream: !!this.micStream,
            hasSystemStream: !!this.systemStream,
            micBufferLength: this.micCurrentBuffer.length,
            systemBufferLength: this.systemCurrentBuffer.length,
            hasMicRecorder: !!this.edenAiMicRecorder,
            hasSystemRecorder: !!this.edenAiSystemRecorder,
            pendingMicChunks: this.edenAiMicChunks.length,
            pendingSystemChunks: this.edenAiSystemChunks.length
        };
    }
}

export const dualStreamAudioService = new DualStreamAudioService();
