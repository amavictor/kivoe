/**
 * Simple WebSocket Server for Testing Kivoe Real-time Features
 *
 * Run with: node test-websocket-server.js
 */

const WebSocket = require('ws');
const http = require('http');

const PORT = 3001;

// Create HTTP server
const server = http.createServer();

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Store active meetings
const meetings = new Map();

wss.on('connection', (ws, req) => {
    console.log('New client connected');

    let clientMeetingId = null;
    let isHost = false;

    ws.on('message', (data) => {
        try {
            const message = JSON.parse(data);
            console.log('Received:', message.type, message);

            switch (message.type) {
                case 'join':
                    handleJoin(ws, message);
                    break;

                case 'leave':
                    handleLeave(ws, message);
                    break;

                case 'translation':
                    handleTranslation(ws, message);
                    break;

                case 'voice_audio':
                    handleVoiceAudio(ws, message);
                    break;

                case 'transcript':
                    handleTranscript(ws, message);
                    break;

                default:
                    console.log('Unknown message type:', message.type);
            }
        } catch (error) {
            console.error('Error parsing message:', error);
            ws.send(JSON.stringify({
                type: 'error',
                message: 'Invalid message format'
            }));
        }
    });

    ws.on('close', () => {
        console.log('Client disconnected');
        if (clientMeetingId) {
            handleLeave(ws, { meetingId: clientMeetingId });
        }
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });

    // Helper functions
    function handleJoin(ws, message) {
        const { meetingId, isHost: host } = message;
        clientMeetingId = meetingId;
        isHost = host;

        // Create meeting if it doesn't exist
        if (!meetings.has(meetingId)) {
            meetings.set(meetingId, new Set());
        }

        // Add client to meeting
        const meeting = meetings.get(meetingId);
        meeting.add(ws);

        // Store client info
        ws.meetingId = meetingId;
        ws.isHost = host;

        console.log(`Client joined meeting ${meetingId} as ${host ? 'host' : 'listener'}`);
        console.log(`Meeting ${meetingId} now has ${meeting.size} participants`);

        // Notify all participants
        broadcast(meetingId, {
            type: 'joined',
            meetingId,
            isHost: host,
            participantCount: meeting.size,
            timestamp: Date.now()
        }, ws);
    }

    function handleLeave(ws, message) {
        const { meetingId } = message;

        if (meetings.has(meetingId)) {
            const meeting = meetings.get(meetingId);
            meeting.delete(ws);

            console.log(`Client left meeting ${meetingId}`);
            console.log(`Meeting ${meetingId} now has ${meeting.size} participants`);

            // Notify remaining participants
            broadcast(meetingId, {
                type: 'left',
                meetingId,
                participantCount: meeting.size,
                timestamp: Date.now()
            });

            // Clean up empty meetings
            if (meeting.size === 0) {
                meetings.delete(meetingId);
                console.log(`Meeting ${meetingId} removed (empty)`);
            }
        }
    }

    function handleTranslation(ws, message) {
        const { meetingId, text, accuracy, mood } = message;

        console.log(`[${meetingId}] Translation: "${text}" (${accuracy}% accuracy, mood: ${mood})`);

        // Broadcast translation to all other participants in the meeting
        broadcast(meetingId, {
            type: 'translation',
            meetingId,
            text,
            accuracy,
            mood,
            timestamp: Date.now()
        }, ws);
    }

    function handleVoiceAudio(ws, message) {
        const { meetingId, audioBase64, text } = message;

        console.log(`[${meetingId}] Voice audio for: "${text}"`);

        // Broadcast voice audio to all other participants
        broadcast(meetingId, {
            type: 'voice_audio',
            meetingId,
            audioBase64,
            text,
            timestamp: Date.now()
        }, ws);
    }

    function handleTranscript(ws, message) {
        const { meetingId, source, text, isPartial } = message;

        console.log(`[${meetingId}] Transcript (${source}${isPartial ? ', partial' : ''}): "${text}"`);

        // Broadcast transcript to all other participants
        broadcast(meetingId, {
            type: 'transcript',
            meetingId,
            source,
            text,
            isPartial,
            timestamp: Date.now()
        }, ws);
    }

    function broadcast(meetingId, message, excludeWs = null) {
        if (!meetings.has(meetingId)) return;

        const meeting = meetings.get(meetingId);
        meeting.forEach((client) => {
            // Don't send to the sender if excludeWs is provided
            if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(message));
            }
        });
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`\n🚀 WebSocket Server running on port ${PORT}`);
    console.log(`   ws://localhost:${PORT}/meeting/{meetingId}\n`);
    console.log('📝 Active meetings will be logged here...\n');
});

// Handle server errors
server.on('error', (error) => {
    console.error('Server error:', error);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down server...');
    wss.close(() => {
        server.close(() => {
            console.log('✅ Server closed');
            process.exit(0);
        });
    });
});

// Log active meetings every 30 seconds
setInterval(() => {
    if (meetings.size > 0) {
        console.log('\n📊 Active Meetings:');
        meetings.forEach((participants, meetingId) => {
            console.log(`   ${meetingId}: ${participants.size} participant(s)`);
        });
        console.log('');
    }
}, 30000);
