/**
 * Vosk Audio Worklet Processor
 * Processes audio data for Vosk speech recognition
 */

class VoskAudioProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.bufferSize = 8192;
        this.buffer = new Float32Array(this.bufferSize);
        this.bufferIndex = 0;
    }

    process(inputs, outputs, parameters) {
        const input = inputs[0];

        if (input.length > 0) {
            const channelData = input[0];

            for (let i = 0; i < channelData.length; i++) {
                this.buffer[this.bufferIndex++] = channelData[i];

                // When buffer is full, send it to main thread
                if (this.bufferIndex >= this.bufferSize) {
                    // Convert Float32Array to Int16Array (Vosk expects 16-bit PCM)
                    const int16Buffer = new Int16Array(this.bufferSize);
                    for (let j = 0; j < this.bufferSize; j++) {
                        const s = Math.max(-1, Math.min(1, this.buffer[j]));
                        int16Buffer[j] = s < 0 ? s * 0x8000 : s * 0x7FFF;
                    }

                    this.port.postMessage({ audio: int16Buffer.buffer }, [int16Buffer.buffer]);
                    this.bufferIndex = 0;
                }
            }
        }

        return true; // Keep processor alive
    }
}

registerProcessor('vosk-audio-processor', VoskAudioProcessor);
