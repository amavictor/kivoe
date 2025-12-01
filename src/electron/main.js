/**
 * Electron Main Process
 * Entry point for the Electron application
 */

import electron from 'electron';
import { LICENSE_CODE } from '../../constants.js';
import { WindowManager } from './windows/index.js';
import { registerIPCHandlers } from './handlers/ipc.js';

const { app, session } = electron;

// Initialize window manager
const windowManager = new WindowManager(app);

// Enable media features
app.commandLine.appendSwitch('enable-speech-input', 'true');

/**
 * App ready handler
 * Initializes windows and sets up permissions
 */
app.whenReady().then(() => {
    // Create main window
    windowManager.createMainWindow(LICENSE_CODE);

    // Set up media permissions
    session.defaultSession.setPermissionRequestHandler((_, permission, callback) => {
        if (permission === 'media') {
            callback(true);
        } else {
            callback(false);
        }
    });

    // Register all IPC handlers
    registerIPCHandlers(app, windowManager);

    // Launch assistant window after a short delay
    setTimeout(() => {
        windowManager.createAssistantWindow();
    }, 1000);
});

/**
 * Quit app when all windows are closed
 */
app.on('window-all-closed', () => {
    app.quit();
});