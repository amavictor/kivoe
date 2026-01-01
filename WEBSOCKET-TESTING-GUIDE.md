# WebSocket Testing Guide

This guide will help you test the real-time translation and transcription features in Kivoe.

## Prerequisites

Make sure you have the `ws` package installed:

```bash
npm install ws
```

## Step 1: Start the WebSocket Server

In one terminal, run:

```bash
node test-websocket-server.js
```

You should see:
```
🚀 WebSocket Server running on port 3001
   ws://localhost:3001/meeting/{meetingId}
```

The server will log all connections, messages, and active meetings.

## Step 2: Testing the Flow

### Scenario 1: Sign Language Translation (Host → Listener)

**Setup:**
- Open two browser windows/tabs
- Window 1: Signing User (Host)
- Window 2: Listener (Interviewer/Teacher)

**Window 1 (Signing User):**
1. Go to Settings → Personalized Voice
2. Select your preferred TTS voice
3. Select your preferred STT model (Vosk, Nova 3, or OpenAI)
4. Go back to the main assistant
5. Click "Translate" to enter sign language mode
6. Open the browser console and run:
   ```javascript
   // Generate a meeting ID
   const meetingId = 'abc-defg-hij'; // Or use a generated one

   // Connect as host
   window.webSocketService.connect(meetingId, true);
   ```
7. Start signing (the translation will appear)
8. The translation should automatically be sent to the WebSocket server

**Window 2 (Listener):**
1. Open the browser console and run:
   ```javascript
   // Connect to the same meeting as a listener
   const meetingId = 'abc-defg-hij'; // Same ID as Window 1

   // Connect as listener (not host)
   window.webSocketService.connect(meetingId, false);

   // Set up the translation receiver
   window.webSocketService.onTranslationReceived = (data) => {
       console.log('Received translation:', data);
       // Update the UI (you can manually dispatch to Redux)
       // Or use the ListenerTranslation component
   };
   ```
2. You should now receive translations from Window 1

### Scenario 2: Dual-Stream Transcription (Meeting Transcript)

**Setup:**
- Open two browser windows
- Both will be in a "meeting" together

**Window 1:**
1. Go to the assistant
2. Click "Listen" to start transcription
3. In the console:
   ```javascript
   const meetingId = 'test-meeting-123';
   window.webSocketService.connect(meetingId, true);
   ```
4. Speak into your microphone
5. Your transcript should appear locally AND be sent to the server

**Window 2:**
1. In the console:
   ```javascript
   const meetingId = 'test-meeting-123'; // Same ID
   window.webSocketService.connect(meetingId, false);

   // Set up transcript receiver
   window.webSocketService.onMessage = (data) => {
       console.log('Received transcript:', data);
   };
   ```
2. You should see transcripts from Window 1 appearing

### Scenario 3: Testing the Complete UI Flow

**Using the FloatingTranslation Component:**

1. **As Signing User (Host):**
   - Start signing
   - The FloatingTranslation modal should appear
   - Try the controls:
     - Click the speaker icon to hear the TTS voice
     - Select a mood (Neutral, Happy, Calm, Excited)
     - Click "Clear" to reset the translation
     - Toggle "Auto-send" to automatically send translations
     - Click "Send" to manually send

2. **As Listener:**
   - Open the ListenerTranslation component
   - You should see incoming translations
   - Auto-play voice should work automatically
   - Try toggling auto-play on/off

## Step 3: Debugging

### Check WebSocket Connection

In the browser console:

```javascript
// Check connection status
console.log('Connected:', window.webSocketService.isConnected());

// Get connection state
console.log('State:', window.webSocketService.getState());

// Check active meetings on server
// (Look at the server terminal logs)
```

### Monitor Server Logs

The server will log:
- New connections
- Participant joins/leaves
- Translations received
- Transcripts received
- Active meetings every 30 seconds

### Common Issues

**Issue: "Connection refused"**
- Make sure the WebSocket server is running on port 3001
- Check that no other service is using port 3001

**Issue: "Translations not appearing"**
- Check that both clients are connected to the SAME meeting ID
- Verify the WebSocket connection status
- Check the browser console for errors

**Issue: "Voice not playing"**
- Make sure you've selected a TTS voice in settings
- Check the Eleven Labs API key is valid
- Look for errors in the console

## Step 4: Testing Eden AI STT

To test the online speech-to-text models:

1. Go to Settings → Personalized Voice
2. Select "Nova 3 (Deepgram)" or "OpenAI Whisper"
3. Start transcription (Listen mode)
4. The service will:
   - Capture audio in 3-second batches
   - Send to Eden AI
   - Poll for results every 500ms
   - Display transcripts when ready

**Note:** Online models have slight latency (3-4 seconds) due to batching and async processing.

## Step 5: Advanced Testing

### Manual Message Sending

You can manually send messages through the WebSocket:

```javascript
// Send a translation
window.webSocketService.sendTranslation(
    "Hello world",  // text
    95,             // accuracy
    "happy"         // mood
);

// Send a transcript
window.webSocketService.sendTranscript(
    "user",         // source: "user" or "companion"
    "Test message", // text
    false           // isPartial
);
```

### Simulating Multiple Participants

Open 3+ browser windows and connect them all to the same meeting ID. Translations and transcripts should broadcast to all participants except the sender.

## Expected Behavior

### Translation Flow:
1. User signs → Detection happens → Translation text updated
2. If auto-send is ON and WebSocket connected → Automatically sends
3. If auto-send is OFF → User clicks "Send" button
4. Other participants receive translation with accuracy and mood
5. If auto-play is ON → Voice plays automatically on listener side

### Transcription Flow:
1. User speaks → Audio captured (Vosk or Eden AI)
2. Transcript generated (partial then final)
3. Final transcript sent via WebSocket
4. Other participants see transcript with source label

## Cleanup

When done testing:

1. Stop the WebSocket server: `Ctrl+C`
2. Disconnect from meetings:
   ```javascript
   window.webSocketService.disconnect();
   ```

## Next Steps

For production, you'll need to:
1. Deploy a WebSocket server to a cloud platform (AWS, Heroku, etc.)
2. Use `wss://` (secure WebSocket) instead of `ws://`
3. Update the production URL in [webSocketService.js](src/ui/services/webSocketService.js:33)
4. Add authentication/authorization
5. Add rate limiting
6. Add persistence (store meeting history, etc.)
