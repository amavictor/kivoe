/**
 * Preload Script
 * Exposes secure IPC communication to renderer process
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
    // Cookie management
    cookies: {
        get: (filter) => ipcRenderer.invoke('cookies:get', filter),
        set: (details) => ipcRenderer.invoke('cookies:set', details),
        remove: (filter) => ipcRenderer.invoke('cookies:remove', filter),
    },

    // Audio transcription
    transcribe: (audioData) => ipcRenderer.invoke('transcribe-audio', audioData),

    // Vosk speech recognition
    vosk: {
        getModelInfo: () => ipcRenderer.invoke('vosk:get-model-info'),
        isModelAvailable: () => ipcRenderer.invoke('vosk:is-model-available'),
    },

    // Assistant window management
    launchAssistant: () => ipcRenderer.invoke('assistant:launch'),
    closeAssistant: () => ipcRenderer.invoke('assistant:close'),

    // Mouse event management
    setIgnoreMouseEvents: (ignore, options) =>
        ipcRenderer.send('set-ignore-mouse-events', ignore, options),

    // Screen capture
    captureScreen: () => ipcRenderer.invoke('capture-screen'),

    // System audio capture
    captureSystemAudio: () => ipcRenderer.invoke('capture-system-audio'),
});
