import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  shortcuts: {
    coreNavigation: {
      activateKivoe: "Cmd + K",
      showHide: "Cmd + H",
      startOver: "Cmd + R",
      toggleTranslate: "Cmd + T",
      openKebabMenu: "Cmd + .",
    },
    quickActions: {
      cancelCurrentAction: "Esc",
      pushToTalk: "Space",
      sendAction: "Enter",
      enableAutoSend: "Cmd + S",
      increaseOpacity: "Cmd + O",
      decreaseOpacity: "Cmd + I",
    },
    accessibility: {
      navigateInterfaceElements: "Tab",
      backwards: "Shift + Tab",
      increaseTextSize: "Cmd + =",
      decreaseTextSize: "Cmd + -",
    }
  },
  autoLaunch: {
    enabled: false,
    launchMode: "full", // "full" | "background" | "minimized"
    startupDelay: "15", // "15" | "30" | "60" | "120" (in seconds)
  },
  autoSend: {
    enabled: false,
    sendDelay: {
      enabled: false,
      seconds: 3,
    },
    showCountdown: false,
    visualConfirmation: false,
    protectionSettings: {
      preventProfanity: false,
      requireConfirmationLongMessages: false,
      pauseDuringNoise: false,
    },
  },
  videoCommunication: {
    isActive: false,
    hasPermission: null,
    translationText: "",
    gestureRecognition: {
      accuracy: 0,
      latency: 0,
      frameRate: 0,
    },
    accessibility: {
      highContrast: false,
      largeText: false,
    },
  },
  visibility: {
    opacity: 100,
    transitionSpeed: "smooth", // "instant" | "smooth" | "slow"
    autoAdjust: {
      decreaseOnInactivity: false,
      fullOpacityOnHover: false,
      adaptToBackground: false,
    },
  },
  // Speech-to-Text settings for online call listening
  speechToText: {
    model: "vosk", // "vosk" | "eden_ai_nova3" | "eden_ai_openai"
    language: "en",
  },
  // Auto-send translation settings
  autoSendTranslation: false,
  // Selected mood for translation
  translationMood: "neutral", // "neutral" | "happy" | "sad" | "excited" | "calm"
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSettings: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    updateShortcut: (state, { payload }) => {
      const { category, key, value } = payload;
      if (state.shortcuts[category]) {
        state.shortcuts[category][key] = value;
      }
    },
    updateAutoLaunch: (state, { payload }) => {
      state.autoLaunch = {
        ...state.autoLaunch,
        ...payload,
      };
    },
    updateAutoSend: (state, { payload }) => {
      state.autoSend = {
        ...state.autoSend,
        ...payload,
      };
    },
    updateAutoSendProtection: (state, { payload }) => {
      state.autoSend.protectionSettings = {
        ...state.autoSend.protectionSettings,
        ...payload,
      };
    },
    updateVideoCommunication: (state, { payload }) => {
      state.videoCommunication = {
        ...state.videoCommunication,
        ...payload,
      };
    },
    updateVideoAccessibility: (state, { payload }) => {
      state.videoCommunication.accessibility = {
        ...state.videoCommunication.accessibility,
        ...payload,
      };
    },
    updateGestureRecognition: (state, { payload }) => {
      state.videoCommunication.gestureRecognition = {
        ...state.videoCommunication.gestureRecognition,
        ...payload,
      };
    },
    updateVisibility: (state, { payload }) => {
      state.visibility = {
        ...state.visibility,
        ...payload,
      };
    },
    updateVisibilityAutoAdjust: (state, { payload }) => {
      state.visibility.autoAdjust = {
        ...state.visibility.autoAdjust,
        ...payload,
      };
    },
    updateSpeechToText: (state, { payload }) => {
      state.speechToText = {
        ...state.speechToText,
        ...payload,
      };
    },
    setAutoSendTranslation: (state, { payload }) => {
      state.autoSendTranslation = payload;
    },
    setTranslationMood: (state, { payload }) => {
      state.translationMood = payload;
    },
  },
});

export const {
  setSettings,
  updateShortcut,
  updateAutoLaunch,
  updateAutoSend,
  updateAutoSendProtection,
  updateVideoCommunication,
  updateVideoAccessibility,
  updateGestureRecognition,
  updateVisibility,
  updateVisibilityAutoAdjust,
  updateSpeechToText,
  setAutoSendTranslation,
  setTranslationMood
} = settingsSlice.actions;
const settingsReducer = settingsSlice.reducer;
export default settingsReducer;
