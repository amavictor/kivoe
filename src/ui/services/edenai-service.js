import { EDENAI_ENDPOINTS } from '../utils/urls';
import { getEdenAIToken } from '../utils/edenaiToken';

/**
 * Eden AI Aggregator Service
 * Secure implementation for multi-model AI interactions
 * Chat endpoints use JSON with base64-encoded files
 */

/**
 * Send a text + image query to Eden AI
 * @param {string} text - The user's text prompt
 * @param {string} imageBase64 - Base64 encoded screenshot (optional)
 * @param {Object} options - Additional options
 * @returns {Promise} API response
 */
export const sendQuery = async (text, imageBase64 = null, options = {}) => {
    const token = getEdenAIToken();

    if (!token) {
        throw new Error('Eden AI API token not found. Please configure your API token.');
    }

    const {
        providers = 'openai/gpt-4o,google/gemini-2.0-flash-001,anthropic/claude-3-5-sonnet-20241022',
        temperature = 0.7,
        maxTokens = 2000,
        previousHistory = [],
    } = options;

    // Build JSON params
    const params = {
        providers: providers,
        text: text,
        chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
        previous_history: previousHistory,
        temperature: temperature,
        max_tokens: maxTokens,
    };

    // Add file as base64 string if provided
    if (imageBase64) {
        params.file = imageBase64;
    }

    try {
        const response = await fetch(EDENAI_ENDPOINTS.TEXT_CHAT, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData?.detail || `Eden AI API request failed with status ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Eden AI Query Error:', error);
        throw error;
    }
};

/**
 * Query Eden AI (returns complete response)
 * Note: Eden AI doesn't actually stream token-by-token, it returns the complete response at once
 * @param {string} text - The user's text prompt
 * @param {File|string} file - File object or base64 encoded screenshot (optional)
 * @param {Object} options - Additional options
 * @returns {Promise<string>} The complete response text
 */
export const streamQuery = async (text, file = null, options = {}) => {
    const token = getEdenAIToken();

    if (!token) {
        throw new Error('Eden AI API token not found. Please configure your API token.');
    }

    const {
        providers = 'openai/gpt-4o',
        temperature = 0.7,
        maxTokens = 2000,
        previousHistory = [],
    } = options;

    try {
        let response;
        let endpoint;

        if (file) {
            // Always use multimodal endpoint when file is present
            endpoint = EDENAI_ENDPOINTS.MULTIMODAL_CHAT;

            // Check if file is a File object or base64 string
            const isFileObject = file instanceof File;

            if (isFileObject) {
                // Validate file type - only images are supported
                const mimeType = file.type;
                if (!mimeType || !mimeType.startsWith('image/')) {
                    throw new Error('Only image files are supported (PNG, JPG, GIF, WebP). PDF and document support is not available for multimodal chat.');
                }

                // Convert File object to base64
                const base64Data = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        // Strip the data URL prefix to get pure base64
                        const result = reader.result.split(',')[1];
                        resolve(result);
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });

                // Build multimodal message content according to Eden AI format
                const contentArray = [
                    {
                        type: 'text',
                        content: {
                            text: text
                        }
                    },
                    {
                        type: 'media_base64',
                        content: {
                            media_base64: base64Data,
                            media_type: mimeType
                        }
                    }
                ];

                // Build messages array with history
                const messages = [];

                // Add previous history (if any)
                if (previousHistory && previousHistory.length > 0) {
                    previousHistory.forEach(msg => {
                        messages.push({
                            role: msg.role,
                            content: [
                                {
                                    type: 'text',
                                    content: {
                                        text: msg.message
                                    }
                                }
                            ]
                        });
                    });
                }

                // Add current user message with file
                messages.push({
                    role: 'user',
                    content: contentArray
                });

                const params = {
                    providers: [providers], // Must be array
                    messages: messages,
                    chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                    temperature: temperature,
                    max_tokens: maxTokens,
                    response_as_dict: true,
                    attributes_as_list: false,
                    show_base_64: true,
                    show_original_response: false,
                };

                // Debug logging
                console.log('Eden AI Request (File upload):', {
                    endpoint,
                    fileName: file.name,
                    fileType: mimeType,
                    providers: providers,
                    messageCount: messages.length,
                    base64Length: base64Data.length,
                });

                response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify(params),
                });
            } else {
                // Use JSON with base64 for screenshots
                const mimeType = file.split(';')[0].split(':')[1];
                const isImage = mimeType && mimeType.startsWith('image/');

                if (!isImage) {
                    throw new Error('Screenshot must be an image format.');
                }

                // Strip the data URL prefix to get pure base64
                // From: "data:image/png;base64,iVBORw0K..."
                // To: "iVBORw0K..."
                const base64Data = file.split(',')[1];

                // Build multimodal message content according to Eden AI format
                const contentArray = [
                    {
                        type: 'text',
                        content: {
                            text: text
                        }
                    },
                    {
                        type: 'media_base64',
                        content: {
                            media_base64: base64Data,
                            media_type: mimeType
                        }
                    }
                ];

                // Build messages array with history
                const messages = [];

                // Add previous history (if any)
                if (previousHistory && previousHistory.length > 0) {
                    previousHistory.forEach(msg => {
                        messages.push({
                            role: msg.role,
                            content: [
                                {
                                    type: 'text',
                                    content: {
                                        text: msg.message
                                    }
                                }
                            ]
                        });
                    });
                }

                // Add current user message with image
                messages.push({
                    role: 'user',
                    content: contentArray
                });

                const params = {
                    providers: [providers], // Must be array
                    messages: messages,
                    chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                    temperature: temperature,
                    max_tokens: maxTokens,
                    response_as_dict: true,
                    attributes_as_list: false,
                    show_base_64: true,
                    show_original_response: false,
                };

                // Debug logging
                console.log('Eden AI Request (JSON/base64):', {
                    endpoint,
                    hasScreenshot: true,
                    providers: providers,
                    messageCount: messages.length,
                    mimeType: mimeType,
                    base64Length: base64Data.length,
                });

                response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify(params),
                });
            }
        } else {
            // Use text chat endpoint for text-only
            endpoint = EDENAI_ENDPOINTS.TEXT_CHAT;

            const params = {
                providers: providers,
                text: text,
                chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                previous_history: previousHistory,
                temperature: temperature,
                max_tokens: maxTokens,
            };

            // Debug logging
            console.log('Eden AI Request (text-only):', {
                endpoint,
                provider: providers,
            });

            response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(params),
            });
        }

        if (!response.ok) {
            // Try to parse as JSON first, fallback to text if it fails
            const contentType = response.headers.get('content-type');
            let errorMessage;

            if (contentType && contentType.includes('application/json')) {
                const errorData = await response.json();
                errorMessage = errorData?.detail || `Eden AI request failed with status ${response.status}`;
            } else {
                const errorText = await response.text();
                console.error('Non-JSON error response:', errorText);
                errorMessage = `Eden AI request failed with status ${response.status}. Check console for details.`;
            }

            throw new Error(errorMessage);
        }

        const data = await response.json();

        console.log('Eden AI Response:', data);

        // Extract response (both endpoints use response_as_dict format)
        // Response format: { "provider/model": { "status": "success", "generated_text": "...", ... } }
        const providerKey = Object.keys(data)[0];
        const providerData = data[providerKey];

        if (providerData?.status === 'success' && providerData?.generated_text) {
            return providerData.generated_text;
        }

        // If provider failed, throw error with details
        if (providerData?.status === 'fail') {
            const errorMsg = providerData?.error?.message || 'Provider request failed';
            throw new Error(`Eden AI provider error: ${errorMsg}`);
        }

        throw new Error('No response text found in API response');
    } catch (error) {
        console.error('Eden AI Query Error:', error);
        throw error;
    }
};

/**
 * Get available providers from Eden AI
 * @returns {Promise} List of available AI providers
 */
export const getAvailableProviders = async () => {
    const token = getEdenAIToken();

    if (!token) {
        throw new Error('Eden AI API token not found. Please configure your API token.');
    }

    try {
        const response = await fetch(EDENAI_ENDPOINTS.INFO_PROVIDERS, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData?.detail || `Failed to fetch providers: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Failed to fetch providers:', error);
        throw error;
    }
};

/**
 * Validate screenshot before sending to API
 * @param {string} base64Image - Base64 encoded image
 * @returns {boolean} Whether the image is valid
 */
export const validateScreenshot = (base64Image) => {
    if (!base64Image) return false;

    // Check if it's a valid base64 string
    const base64Regex = /^data:image\/(png|jpeg|jpg|gif|webp);base64,/;
    if (!base64Regex.test(base64Image)) {
        console.error('Invalid image format. Must be base64 encoded image.');
        return false;
    }

    // Check size (max 10MB for safety)
    const sizeInBytes = (base64Image.length * 3) / 4;
    const maxSizeInBytes = 10 * 1024 * 1024; // 10MB

    if (sizeInBytes > maxSizeInBytes) {
        console.error('Image too large. Must be less than 10MB.');
        return false;
    }

    return true;
};

export default {
    sendQuery,
    streamQuery,
    getAvailableProviders,
    validateScreenshot,
};
