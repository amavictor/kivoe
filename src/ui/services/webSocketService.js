class WebSocketService {
    constructor() {
        this.ws = null;
        this.meetingId = null;
        this.isHost = false;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 1000;

        // Callbacks
        this.onOpen = null;
        this.onClose = null;
        this.onError = null;
        this.onMessage = null;
        this.onTranslationReceived = null;
        this.onVoiceAudioReceived = null;
        this.onParticipantJoined = null;
        this.onParticipantLeft = null;
    }

    connect(meetingId, isHost = false) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            console.log('[WebSocket] Already connected');
            return Promise.resolve();
        }

        this.meetingId = meetingId;
        this.isHost = isHost;

        return new Promise((resolve, reject) => {
            try {
                // Use wss:// for production, ws://localhost for development
                const wsUrl = import.meta.env.DEV
                    ? `ws://localhost:3001/meeting/${meetingId}`
                    : `wss://your-server.com/meeting/${meetingId}`;

                this.ws = new WebSocket(wsUrl);

                this.ws.onopen = () => {
                    console.log('[WebSocket] Connected to meeting:', meetingId);
                    this.reconnectAttempts = 0;

                    // Send join message
                    this.send({
                        type: 'join',
                        meetingId,
                        isHost,
                        timestamp: Date.now()
                    });

                    this.onOpen?.();
                    resolve();
                };

                this.ws.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        this._handleMessage(data);
                    } catch (error) {
                        console.error('[WebSocket] Error parsing message:', error);
                    }
                };

                this.ws.onerror = (error) => {
                    console.error('[WebSocket] Error:', error);
                    this.onError?.(error);
                    reject(error);
                };

                this.ws.onclose = () => {
                    console.log('[WebSocket] Connection closed');
                    this.onClose?.();
                    this._attemptReconnect();
                };

            } catch (error) {
                console.error('[WebSocket] Connection error:', error);
                reject(error);
            }
        });
    }

    disconnect() {
        if (this.ws) {
            // Send leave message before closing
            this.send({
                type: 'leave',
                meetingId: this.meetingId,
                timestamp: Date.now()
            });

            this.ws.close();
            this.ws = null;
        }

        this.meetingId = null;
        this.reconnectAttempts = 0;
    }

    send(data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        } else {
            console.warn('[WebSocket] Cannot send, connection not open');
        }
    }

    sendTranslation(text, accuracy, mood = 'neutral') {
        this.send({
            type: 'translation',
            meetingId: this.meetingId,
            text,
            accuracy,
            mood,
            timestamp: Date.now()
        });
    }

    /**
     * Send voice audio data (base64) to other participants
     * This allows listeners to play the voice without generating it themselves
     */
    sendVoiceAudio(audioBase64, text) {
        this.send({
            type: 'voice_audio',
            meetingId: this.meetingId,
            audioBase64,
            text,
            timestamp: Date.now()
        });
    }

    sendTranscript(source, text, isPartial) {
        this.send({
            type: 'transcript',
            meetingId: this.meetingId,
            source,
            text,
            isPartial,
            timestamp: Date.now()
        });
    }

    _handleMessage(data) {
        console.log('[WebSocket] Received:', data.type);

        switch (data.type) {
            case 'joined':
                this.onParticipantJoined?.(data);
                break;

            case 'left':
                this.onParticipantLeft?.(data);
                break;

            case 'translation':
                this.onTranslationReceived?.(data);
                break;

            case 'voice_audio':
                this.onVoiceAudioReceived?.(data);
                break;

            case 'transcript':
                this.onMessage?.(data);
                break;

            case 'error':
                console.error('[WebSocket] Server error:', data.message);
                this.onError?.(new Error(data.message));
                break;

            default:
                console.log('[WebSocket] Unknown message type:', data.type);
        }
    }

    _attemptReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.log('[WebSocket] Max reconnect attempts reached');
            return;
        }

        this.reconnectAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

        console.log(`[WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

        setTimeout(() => {
            if (this.meetingId) {
                this.connect(this.meetingId, this.isHost);
            }
        }, delay);
    }

    isConnected() {
        return this.ws && this.ws.readyState === WebSocket.OPEN;
    }

    getState() {
        return {
            connected: this.isConnected(),
            meetingId: this.meetingId,
            isHost: this.isHost,
            reconnectAttempts: this.reconnectAttempts
        };
    }
}

// Export singleton instance
export const webSocketService = new WebSocketService();

// Utility function to generate meeting IDs
export const generateMeetingId = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    const generatePart = (length) => {
        return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    };

    return `${generatePart(3)}-${generatePart(4)}-${generatePart(3)}`;
};
