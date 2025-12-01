import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    listening: false,
    signingActive: false,
    cameraActive: false,
    handTrackingActive: false,
    translationText: "",
    accuracy: 0,
    showFloatingTranslation: false,
    currentView: "chat", // chat, transcript, translate
    showCameraPreview: false,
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
    setShowCameraPreview
} = assitantSlice.actions;

const assistantReducer = assitantSlice.reducer;

export default assistantReducer;
