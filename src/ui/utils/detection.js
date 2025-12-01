import * as tf from '@tensorflow/tfjs';

export const labelMap = {
    1: { name: 'Hello', color: 'red' },
    2: { name: 'Thank You', color: 'yellow' },
    3: { name: 'I Love You', color: 'lime' },
    4: { name: 'Yes', color: 'blue' },
    5: { name: 'No', color: 'purple' },
};

// Alias for backward compatibility
export const basicLabelMap = labelMap;

/**
 * Load TensorFlow model from URL (local or cloud)
 * @param {string} modelUrl - URL to model.json
 * @returns {Promise<tf.GraphModel>} Loaded model
 */
export const loadModel = async (modelUrl) => {
    try {
        console.log('[Detection] Loading model from:', modelUrl);
        const model = await tf.loadGraphModel(modelUrl);
        console.log("haa!!!!", model)
        console.log('[Detection] ✅ Model loaded successfully');
        return model;
    } catch (error) {
        console.error('[Detection] ❌ Error loading model:', error);
        throw error;
    }
};

/**
 * Process video frame and run detection
 * @param {HTMLVideoElement} videoElement - Video element
 * @param {tf.GraphModel} model - Loaded TensorFlow model
 * @returns {Promise<Object>} Detection results with boxes, classes, scores
 */
export const runDetection = async (videoElement, model) => {
    if (!videoElement || !model) {
        return null;
    }

    const startTime = performance.now();
    

    try {
        // Convert video frame to tensor
        const img = tf.browser.fromPixels(videoElement);
        const resized = tf.image.resizeBilinear(img, [640, 480]);
        const casted = resized.cast('int32');
        const expanded = casted.expandDims(0);

        // Run inference
        const predictions = await model.executeAsync(expanded);

        // DETAILED LOGGING - Log the raw predictions to understand structure
        console.log('========== DETECTION DEBUG ==========');
        console.log('[Detection] Raw predictions:', predictions);
        console.log('[Detection] Predictions length:', predictions.length);
        console.log('[Detection] Type of predictions:', typeof predictions);
        console.log('[Detection] Is Array?:', Array.isArray(predictions));

        // Log each prediction element
        if (Array.isArray(predictions)) {
            predictions.forEach((pred, idx) => {
                console.log(`[Detection] Prediction[${idx}]:`, pred);
                console.log(`[Detection] Prediction[${idx}] shape:`, pred.shape);
                console.log(`[Detection] Prediction[${idx}] dtype:`, pred.dtype);
            });
        }

        // Extract detection results
        // Your original code used indices [1], [2], [4]
        const boxes = predictions[1] ? await predictions[1].array() : [];
        const classes = predictions[2] ? await predictions[2].array() : [];
        const scores = predictions[4] ? await predictions[4].array() : [];

        console.log('[Detection] Boxes array:', boxes);
        console.log('[Detection] Classes array:', classes);
        console.log('[Detection] Scores array:', scores);
        console.log('[Detection] Boxes length:', boxes.length);
        console.log('[Detection] Classes length:', classes.length);
        console.log('[Detection] Scores length:', scores.length);

        if (boxes[0]) {
            console.log('[Detection] First box:', boxes[0]);
            console.log('[Detection] Boxes[0] length:', boxes[0].length);
        }
        if (classes[0]) {
            console.log('[Detection] First class:', classes[0]);
        }
        if (scores[0]) {
            console.log('[Detection] First score:', scores[0]);
            console.log('[Detection] Max score:', Math.max(...scores[0]));
        }
        console.log('=====================================');

        // Calculate inference latency
        const latency = performance.now() - startTime;

        // Cleanup tensors
        tf.dispose(img);
        tf.dispose(resized);
        tf.dispose(casted);
        tf.dispose(expanded);
        tf.dispose(predictions);

        return {
            boxes: boxes[0] || [],
            classes: classes[0] || [],
            scores: scores[0] || [],
            latency: Math.round(latency),
        };
    } catch (error) {
        console.error('[Detection] Error during detection:', error);
        return null;
    }
};

/**
 * Process detection results to extract meaningful data
 * @param {Object} detection - Raw detection results
 * @param {number} confidenceThreshold - Minimum confidence (0-1)
 * @returns {Object} Processed results with filtered detections
 */
export const processDetectionResults = (detection, confidenceThreshold = 0.6) => {
    if (!detection || !detection.boxes || !detection.classes || !detection.scores) {
        return {
            detections: [],
            highestConfidence: 0,
            averageConfidence: 0,
            detectedSigns: [],
        };
    }

    const { boxes, classes, scores } = detection;
    const validDetections = [];
    const detectedSigns = [];
    let confidenceSum = 0;

    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i] && classes[i] && scores[i] > confidenceThreshold) {
            const classId = classes[i];
            const confidence = scores[i];
            const signName = labelMap[classId]?.name || `Unknown (${classId})`;

            validDetections.push({
                box: boxes[i],
                classId,
                className: signName,
                confidence,
                color: labelMap[classId]?.color || 'white',
            });

            detectedSigns.push(signName);
            confidenceSum += confidence;
        }
    }

    const highestConfidence = validDetections.length > 0
        ? Math.max(...validDetections.map(d => d.confidence))
        : 0;

    const averageConfidence = validDetections.length > 0
        ? confidenceSum / validDetections.length
        : 0;

    return {
        detections: validDetections,
        highestConfidence,
        averageConfidence,
        detectedSigns,
    };
};

/**
 * Calculate FPS from frame timestamps
 */
export class FPSCalculator {
    constructor(sampleSize = 30) {
        this.frameTimes = [];
        this.sampleSize = sampleSize;
    }

    update(timestamp) {
        this.frameTimes.push(timestamp);

        if (this.frameTimes.length > this.sampleSize) {
            this.frameTimes.shift();
        }
    }

    getFPS() {
        if (this.frameTimes.length < 2) {
            return 0;
        }

        const timeSpan = this.frameTimes[this.frameTimes.length - 1] - this.frameTimes[0];
        const fps = (this.frameTimes.length - 1) / (timeSpan / 1000);

        return Math.round(fps);
    }

    reset() {
        this.frameTimes = [];
    }
}

/**
 * Smooth position tracker for reducing jitter
 */
class SmoothTracker {
    constructor(smoothing = 0.5) {
        this.positions = new Map();
        this.smoothing = smoothing; // 0 = no smoothing, 1 = max smoothing
    }

    smooth(id, newX, newY, newWidth, newHeight) {
        const key = `${id}`;
        const prev = this.positions.get(key);

        if (!prev) {
            const pos = { x: newX, y: newY, width: newWidth, height: newHeight };
            this.positions.set(key, pos);
            return pos;
        }

        // Linear interpolation for smooth movement
        const smoothed = {
            x: prev.x + (newX - prev.x) * (1 - this.smoothing),
            y: prev.y + (newY - prev.y) * (1 - this.smoothing),
            width: prev.width + (newWidth - prev.width) * (1 - this.smoothing),
            height: prev.height + (newHeight - prev.height) * (1 - this.smoothing),
        };

        this.positions.set(key, smoothed);
        return smoothed;
    }

    clear() {
        this.positions.clear();
    }
}

// Create global smooth tracker instance
const smoothTracker = new SmoothTracker(0.3);

/**
 * Draw detection rectangles on canvas with smooth movement
 * @param {Array} boxes - Bounding boxes
 * @param {Array} classes - Class IDs
 * @param {Array} scores - Confidence scores
 * @param {number} threshold - Minimum confidence threshold
 * @param {number} imgWidth - Image width
 * @param {number} imgHeight - Image height
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 */
export const drawRect = (boxes, classes, scores, threshold, imgWidth, imgHeight, ctx) => {
    // Enable anti-aliasing for smoother rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i] && classes[i] && scores[i] > threshold) {
            // Extract variables
            const [y, x, height, width] = boxes[i];
            const text = classes[i];
            const signName = labelMap[text]?.name || `Class ${text}`;
            const color = labelMap[text]?.color || 'white';

            // Calculate positions
            const rawX = x * imgWidth;
            const rawY = y * imgHeight;
            const rawWidth = (width * imgWidth) / 2;
            const rawHeight = (height * imgHeight) / 1.5;

            // Apply smoothing for fluid movement
            const smoothed = smoothTracker.smooth(i, rawX, rawY, rawWidth, rawHeight);

            // Draw bounding box with rounded corners for better look
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.shadowColor = color;
            ctx.shadowBlur = 8;

            ctx.beginPath();
            roundRect(ctx, smoothed.x, smoothed.y, smoothed.width, smoothed.height, 8);
            ctx.stroke();

            // Reset shadow for text
            ctx.shadowBlur = 0;

            // Draw label with background
            const confidence = Math.round(scores[i] * 100);
            const label = `${signName} ${confidence}%`;

            // Use better font rendering
            ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
            ctx.textBaseline = 'top';

            const textMetrics = ctx.measureText(label);
            const textWidth = textMetrics.width;
            const textHeight = 24;
            const padding = 8;
            const textX = smoothed.x;
            const textY = smoothed.y - textHeight - padding - 4;

            // Draw semi-transparent background with rounded corners
            ctx.fillStyle = color;
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            roundRect(ctx, textX, textY, textWidth + padding * 2, textHeight + padding, 6);
            ctx.fill();

            // Draw text with shadow for better readability
            ctx.globalAlpha = 1.0;
            ctx.fillStyle = 'white';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
            ctx.shadowBlur = 4;
            ctx.fillText(label, textX + padding, textY + padding);

            // Reset shadow
            ctx.shadowBlur = 0;
        }
    }
};

/**
 * Helper function to draw rounded rectangles
 */
function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}
