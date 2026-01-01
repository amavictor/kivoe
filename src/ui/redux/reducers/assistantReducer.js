import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    listening: false,
    signingActive: false,
    cameraActive: false,
    handTrackingActive: false,
    translationText: "",
    accuracy: 0,
    showFloatingTranslation: false,
    showListenerTranslation: false, // For listener/interviewer view
    isListenerMode: false, // True when user joined as listener (not host)
    currentView: "chat", // chat, transcript, translate
    showCameraPreview: false,
    transcriptMessages: [],
    isTranscribing: false,
    transcriptionStatus: 'idle', // idle, loading_model, starting_mic, starting_system_audio, initializing_audio, active, stopped, error
    // Received translation (from WebSocket, for listener mode)
    receivedTranslation: {
        text: "",
        accuracy: 0,
        mood: "neutral",
        timestamp: null
    }
}

const assitantSlice = createSlice({
    name: "assistant",
    initialState,
    reducers: {
        setListening: (state, action) => {
            state.listening = action.payload;
        },
        setSigningActive: (state, action) => {
            state.signingActive = action.payload;
        },
        setCameraActive: (state, action) => {
            state.cameraActive = action.payload;
        },
        setHandTrackingActive: (state, action) => {
            state.handTrackingActive = action.payload;
        },
        setTranslationText: (state, action) => {
            state.translationText = action.payload;
        },
        appendTranslationText: (state, action) => {
            const newWord = action.payload;
            if (!state.translationText.trim()) {
                state.translationText = newWord;
            } else {
                const newWordParts = newWord.trim().split(' ').filter(w => w);
                const prevWords = state.translationText.trim().split(' ').filter(w => w);
                const newWordLength = newWordParts.length;
                const lastNWords = prevWords.slice(-newWordLength);

                if (lastNWords.join(' ').toLowerCase() !== newWordParts.join(' ').toLowerCase()) {
                    const lastWord = prevWords[prevWords.length - 1];
                    const firstNewWord = newWordParts[0];

                    if (!(lastWord?.toLowerCase() === firstNewWord?.toLowerCase() && newWordParts.length === 1)) {
                        state.translationText = `${state.translationText} ${newWord}`;
                    }
                }
            }
        },
        clearTranslationText: (state) => {
            state.translationText = "";
        },
        setAccuracy: (state, action) => {
            state.accuracy = action.payload;
        },
        setShowFloatingTranslation: (state, action) => {
            state.showFloatingTranslation = action.payload;
        },
        setCurrentView: (state, action) => {
            state.currentView = action.payload;
        },
        setShowCameraPreview: (state, action) => {
            state.showCameraPreview = action.payload;
        },
        addTranscriptMessage: (state, action) => {
            // action.payload: { source: 'user'|'companion', text: string, timestamp: number, isPartial: boolean }
            const { source, text, timestamp, isPartial } = action.payload;

            if (isPartial) {
                // Update the last message if it's from the same source and is partial
                const lastMessage = state.transcriptMessages[state.transcriptMessages.length - 1];
                if (lastMessage && lastMessage.source === source && lastMessage.isPartial) {
                    lastMessage.text = text;
                    lastMessage.timestamp = timestamp;
                } else {
                    // Create new partial message
                    state.transcriptMessages.push({ source, text, timestamp, isPartial: true });
                }
            } else {
                // Finalized message - check if we should update existing partial or create new
                const lastMessage = state.transcriptMessages[state.transcriptMessages.length - 1];
                if (lastMessage && lastMessage.source === source && lastMessage.isPartial) {
                    // Update existing partial message
                    lastMessage.text = text;
                    lastMessage.timestamp = timestamp;
                    lastMessage.isPartial = false;
                } else {
                    // Create new finalized message
                    state.transcriptMessages.push({ source, text, timestamp, isPartial: false });
                }
            }
        },
        clearTranscript: (state) => {
            state.transcriptMessages = [];
        },
        setIsTranscribing: (state, action) => {
            state.isTranscribing = action.payload;
        },
        setTranscriptionStatus: (state, action) => {
            state.transcriptionStatus = action.payload;
        },
        setShowListenerTranslation: (state, action) => {
            state.showListenerTranslation = action.payload;
        },
        setIsListenerMode: (state, action) => {
            state.isListenerMode = action.payload;
        },
        setReceivedTranslation: (state, action) => {
            state.receivedTranslation = {
                ...state.receivedTranslation,
                ...action.payload,
                timestamp: Date.now()
            };
        },
        clearReceivedTranslation: (state) => {
            state.receivedTranslation = {
                text: "",
                accuracy: 0,
                mood: "neutral",
                timestamp: null
            };
        },
    },
})

export const {
    setListening,
    setSigningActive,
    setCameraActive,
    setHandTrackingActive,
    setTranslationText,
    appendTranslationText,
    clearTranslationText,
    setAccuracy,
    setShowFloatingTranslation,
    setCurrentView,
    setShowCameraPreview,
    addTranscriptMessage,
    clearTranscript,
    setIsTranscribing,
    setTranscriptionStatus,
    setShowListenerTranslation,
    setIsListenerMode,
    setReceivedTranslation,
    clearReceivedTranslation
} = assitantSlice.actions;

const assistantReducer = assitantSlice.reducer;

export default assistantReducer;
