/**
 * IPC Handlers
 * Centralized IPC communication handlers for Electron main process
 */

import { ipcMain, session, screen, desktopCapturer } from 'electron';
import { transcribeAudio } from '../utils/audio.js';
import { getModelInfo, isModelAvailable } from '../services/vosk.js';

/**
 * Register all IPC handlers
 * @param {Electron.App} app - Electron app instance
 * @param {Object} windowManager - Window manager instance with window references
 */
export const registerIPCHandlers = (app, windowManager) => {
    // ====================================
    // Audio Transcription
    // ====================================
    ipcMain.handle('transcribe-audio', async (event, audioData) => {
        return transcribeAudio(app, audioData);
    });

    // ====================================
    // Vosk Speech Recognition
    // ====================================
    ipcMain.handle('vosk:get-model-info', async () => {
        return getModelInfo();
    });

    ipcMain.handle('vosk:is-model-available', async () => {
        return isModelAvailable();
    });

    // ====================================
    // Cookie Management
    // ====================================
    ipcMain.handle('cookies:get', async (event, filter) => {
        const cookies = await session.defaultSession.cookies.get(filter || {});
        return cookies;
    });

    ipcMain.handle('cookies:set', async (event, details) => {
        await session.defaultSession.cookies.set(details);
        return { success: true };
    });

    ipcMain.handle('cookies:remove', async (event, filter) => {
        const url = filter.url || 'http://localhost';
        const name = filter.name;
        await session.defaultSession.cookies.remove(url, name);
        return { success: true };
    });

    // ====================================
    // Assistant Window Management
    // ====================================
    ipcMain.handle('assistant:launch', async () => {
        return windowManager.createAssistantWindow();
    });

    ipcMain.handle('assistant:close', async () => {
        return windowManager.closeAssistantWindow();
    });

    // ====================================
    // Mouse Events Management
    // ====================================
    ipcMain.on('set-ignore-mouse-events', (event, ignore, options) => {
        const window = windowManager.getWindowFromWebContents(event.sender);
        if (window) {
            window.setIgnoreMouseEvents(ignore, options);
        }
    });

    // ====================================
    // Screen Capture
    // ====================================
    ipcMain.handle('capture-screen', async () => {
        try {
            const primaryDisplay = screen.getPrimaryDisplay();
            const { width, height } = primaryDisplay.size;

            const sources = await desktopCapturer.getSources({
                types: ['screen'],
                thumbnailSize: {
                    width,
                    height
                }
            });

            const primarySource = sources.find(
                ({ display_id }) => display_id === primaryDisplay.id.toString()
            );

            if (!primarySource) {
                throw new Error('Primary screen source not found');
            }

            const image = primarySource.thumbnail;
            const dataURL = image.toDataURL();

            return { success: true, dataURL };
        } catch (error) {
            console.error('[IPC] Screen capture error:', error);
            throw error;
        }
    });

    // ====================================
    // System Audio Capture
    // ====================================
    ipcMain.handle('capture-system-audio', async () => {
        try {
            const sources = await desktopCapturer.getSources({
                types: ['screen'],
                fetchWindowIcons: false
            });

            // Return the first screen source ID
            // This will allow the renderer to capture system audio
            if (sources.length === 0) {
                throw new Error('No screen sources available for audio capture');
            }

            console.log('[IPC] System audio source ID:', sources[0].id);
            return sources[0].id;
        } catch (error) {
            console.error('[IPC] System audio capture error:', error);
            throw error;
        }
    });
};
