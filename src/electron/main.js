import electron from 'electron';
import { LICENSE_CODE } from '../../constants.js';
import { WindowManager } from './windows/index.js';
import { registerIPCHandlers } from './handlers/ipc.js';

const { app, session } = electron;

const windowManager = new WindowManager(app);

app.commandLine.appendSwitch('enable-speech-input', 'true');

app.whenReady().then(() => {
    windowManager.createMainWindow(LICENSE_CODE);

    session.defaultSession.setPermissionRequestHandler((_, permission, callback) => {
        if (permission === 'media') {
            callback(true);
        } else {
            callback(false);
        }
    });

    registerIPCHandlers(app, windowManager);

    setTimeout(() => {
        windowManager.createAssistantWindow();
    }, 1000);
});

app.on('window-all-closed', () => {
    app.quit();
});
