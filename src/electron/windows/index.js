/**
 * Window Management System
 * Centralized window creation and management for Electron app
 */

import { BrowserWindow, screen } from 'electron';
import path from 'path';
import SuperBrowserWindowKit, {
    AutoresizingMask,
    GlassMaterialVariant,
    SystemColor,
} from 'super-browser-window-kit';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Window Manager Class
 * Handles creation, configuration, and lifecycle of all application windows
 */
export class WindowManager {
    constructor(app) {
        this.app = app;
        this.mainWindow = null;
        this.assistantWindow = null;
    }

    /**
     * Create and configure the main application window
     * @param {string} licenseCode - SuperBrowserWindowKit license code
     * @returns {BrowserWindow} Main window instance
     */
    createMainWindow(licenseCode) {
        SuperBrowserWindowKit.setLicense(licenseCode);

        this.mainWindow = new BrowserWindow({
            maxWidth: 1000,
            maxHeight: 700,
            width: 1000,
            height: 700,
            minWidth: 600,
            minHeight: 400,
            frame: false,
            transparent: true,
            titleBarStyle: 'hiddenInset',
            trafficLightPosition: { x: 20, y: 30 },
            webPreferences: {
                nodeIntegration: false,
                contextIsolation: true,
                preload: path.join(__dirname, '../preload.cjs'),
                webviewTag: true,
                enableRemoteModule: false,
                sandbox: false,
                webSecurity: true,
                allowRunningInsecureContent: false,
            },
            show: false,
        });

        // Load the main window content
        this._loadWindow(this.mainWindow, 'index.html');

        // Apply glass effect and styling
        this._applyMainWindowStyling(licenseCode);
        // this.mainWindow.setContentProtection(true)

        return this.mainWindow;
    }

    /**
     * Create and configure the assistant overlay window
     * @returns {Promise<Object>} Result object with success status
     */
    async createAssistantWindow() {
        try {
            // Check if assistant window already exists
            if (this.assistantWindow && !this.assistantWindow.isDestroyed()) {
                console.log('[WindowManager] Assistant window already exists, focusing it');
                this.assistantWindow.show();
                this.assistantWindow.focus();
                return { success: true, alreadyOpen: true };
            }

            // Get screen dimensions
            const primaryDisplay = screen.getPrimaryDisplay();
            const { width, height } = primaryDisplay.bounds;

            // Create assistant window
            this.assistantWindow = new BrowserWindow({
                width,
                height,
                x: 0,
                y: 0,
                frame: false,
                transparent: true,
                alwaysOnTop: true,
                skipTaskbar: true,
                resizable: false,
                hasShadow: false,
                enableLargerThanScreen: true,
                webPreferences: {
                    nodeIntegration: false,
                    contextIsolation: true,
                    preload: path.join(__dirname, '../preload.cjs'),
                },
                show: false,
            });

            // Make window click-through so users can interact with apps below
            // Forward shape allows certain regions (like the assistant body) to be interactive
            // this.assistantWindow.setIgnoreMouseEvents(true, { forward: true });

            // Load assistant content
            this._loadWindow(this.assistantWindow, 'assistant.html');

            // Show window when ready
            this.assistantWindow.once('ready-to-show', () => {
                this.assistantWindow.show();
            });

            // Clean up reference when closed
            this.assistantWindow.on('closed', () => {
                console.log('[WindowManager] Assistant window closed');
                this.assistantWindow = null;
            });

            // this.assistantWindow.setContentProtection(true);

            return { success: true };
        } catch (error) {
            console.error('[WindowManager] Error creating assistant window:', error);
            throw error;
        }
    }

    /**
     * Close the assistant window
     * @returns {Object} Result object with success status
     */
    closeAssistantWindow() {
        try {
            if (this.assistantWindow && !this.assistantWindow.isDestroyed()) {
                console.log('[WindowManager] Closing assistant window');
                this.assistantWindow.close();
                return { success: true };
            }
            return { success: false, message: 'No assistant window to close' };
        } catch (error) {
            console.error('[WindowManager] Error closing assistant window:', error);
            throw error;
        }
    }

    /**
     * Get window from web contents (helper for IPC handlers)
     * @param {Electron.WebContents} webContents
     * @returns {BrowserWindow|null}
     */
    getWindowFromWebContents(webContents) {
        return BrowserWindow.fromWebContents(webContents);
    }

    /**
     * Load content into a window (handles dev vs production)
     * @private
     * @param {BrowserWindow} window - Window to load content into
     * @param {string} fileName - HTML file name
     */
    _loadWindow(window, fileName) {
        if (process.env.NODE_ENV === 'development') {
            const url = fileName === 'index.html'
                ? 'http://localhost:5123'
                : `http://localhost:5123/${fileName}`;
            window.loadURL(url);
        } else {
            window.loadFile(path.join(this.app.getAppPath(), 'dist-react', fileName));
        }
    }

    /**
     * Apply glass effect and styling to main window
     * @private
     * @param {string} licenseCode - SuperBrowserWindowKit license code
     */
    _applyMainWindowStyling() {
        SuperBrowserWindowKit.enableWindowCornerCustomization();
        SuperBrowserWindowKit.setWindowCornerRadius(
            this.mainWindow.getNativeWindowHandle(),
            26
        );

        this.mainWindow.webContents.once('did-finish-load', () => {
            try {
                if (!SuperBrowserWindowKit) {
                    console.error('[WindowManager] SuperBrowserWindowKit not loaded');
                    return;
                }

                // Sidebar configuration
                const SIDEBAR_CONFIG = {
                    DEFAULT_RATIO: 0.22,
                    MIN_WIDTH: 215,
                    MAX_WIDTH: 420,
                    INSET_X: 10,
                    INSET_TOP: 15,
                    INSET_BOTTOM: 15,
                };

                const nativeHandle = this.mainWindow.getNativeWindowHandle();

                const glassId = SuperBrowserWindowKit.addGlassEffectView(nativeHandle, {
                    cornerRadius: 18,
                });

                SuperBrowserWindowKit.setWindowBackgroundColor(
                    nativeHandle,
                    SystemColor.WindowBackground
                );

                const updateSidebarFrame = () => {
                    const [winWidth, winHeight] = this.mainWindow.getSize();
                    const availableHeight =
                        winHeight - (SIDEBAR_CONFIG.INSET_TOP + SIDEBAR_CONFIG.INSET_BOTTOM);
                    const computedWidth = Math.round(winWidth * SIDEBAR_CONFIG.DEFAULT_RATIO);
                    const width = Math.min(
                        SIDEBAR_CONFIG.MAX_WIDTH,
                        Math.max(SIDEBAR_CONFIG.MIN_WIDTH, computedWidth)
                    );

                    SuperBrowserWindowKit.setViewFrame(nativeHandle, glassId, {
                        width,
                        x: SIDEBAR_CONFIG.INSET_X,
                        y: SIDEBAR_CONFIG.INSET_TOP,
                        height: availableHeight,
                    });
                };

                updateSidebarFrame();
                this.mainWindow.on('resize', updateSidebarFrame);

                SuperBrowserWindowKit.setGlassVariant(
                    nativeHandle,
                    glassId,
                    GlassMaterialVariant.sidebar
                );
                SuperBrowserWindowKit.setViewAutoresizingMask(
                    nativeHandle,
                    glassId,
                    AutoresizingMask.FlexibleHeight | AutoresizingMask.FlexibleWidth
                );

                this.mainWindow.show();
            } catch (err) {
                console.error('[WindowManager] Glass effect setup failed:', err);
            }
        });

        this.mainWindow.show();
    }
}
