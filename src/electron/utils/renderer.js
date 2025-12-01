import path from "path";
import { app } from "electron";

const getRendererDist = () => path.join(app.getAppPath(), "dist-react");
const getIndexHtml = () => path.join(getRendererDist(), "index.html");

export const loadRenderer = (win, viewId) => {
    if (!win) {
        throw new Error("BrowserWindow instance is required to load the renderer");
    }

    if (process.env.NODE_ENV === "development") {
        const url = new URL("http://localhost:5123");
        if (viewId) {
            url.searchParams.set("view", viewId);
        }
        win.loadURL(url.toString());
        return;
    }

    if (viewId) {
        win.loadFile(getIndexHtml(), { query: { view: viewId } });
    } else {
        win.loadFile(getIndexHtml());
    }
};
