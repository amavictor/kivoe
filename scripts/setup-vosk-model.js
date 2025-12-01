/**
 * Vosk Model Setup Script
 * Extracts the downloaded Vosk model for use
 */

import { createReadStream, createWriteStream, existsSync } from 'fs';
import { mkdir, rm } from 'fs/promises';
import { createUnzip } from 'zlib';
import { pipeline } from 'stream/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { createGunzip } from 'zlib';
import { Extract } from 'unzipper';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODEL_DIR = path.join(__dirname, '..', 'public', 'vosk-models');
// Support multiple models - prioritize small browser-optimized model
const MODEL_FILES = [
    'vosk-model-small-en-us-0.15.zip',
    'vosk-model-en-us-0.22.zip',
    'vosk-model-en-us-0.42-gigaspeech.zip'
];

// Find which model file exists
let ZIP_FILE = null;
for (const modelFile of MODEL_FILES) {
    const potentialPath = path.join(MODEL_DIR, modelFile);
    if (existsSync(potentialPath)) {
        ZIP_FILE = potentialPath;
        break;
    }
}

async function setupModel() {
    console.log('[Vosk Setup] Starting model extraction...');

    if (!ZIP_FILE) {
        console.error(`[Vosk Setup] No Vosk model ZIP found in: ${MODEL_DIR}`);
        console.error('[Vosk Setup] Please download a model first. Recommended for browser (40MB):');
        console.error('[Vosk Setup] npm run download-vosk-small');
        console.error('[Vosk Setup] Or larger alternatives:');
        console.error('[Vosk Setup] npm run download-vosk (1.8GB)');
        console.error('[Vosk Setup] npm run download-vosk-large (2.3GB - not recommended for browser)');
        process.exit(1);
    }

    console.log(`[Vosk Setup] Found model: ${path.basename(ZIP_FILE)}`);

    try {
        console.log('[Vosk Setup] Extracting model...');

        await pipeline(
            createReadStream(ZIP_FILE),
            Extract({ path: MODEL_DIR })
        );

        const modelName = path.basename(ZIP_FILE, '.zip');
        console.log('[Vosk Setup] Model extracted successfully!');
        console.log(`[Vosk Setup] Model location: ${MODEL_DIR}/${modelName}`);

        // Optional: Remove ZIP file to save space
        console.log('[Vosk Setup] You can now delete the ZIP file to save space:');
        console.log(`[Vosk Setup] rm ${ZIP_FILE}`);

    } catch (error) {
        console.error('[Vosk Setup] Error extracting model:', error);
        process.exit(1);
    }
}

setupModel();
