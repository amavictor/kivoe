import { EDENAI_ENDPOINTS } from '../utils/urls';
import { getEdenAIToken } from '../utils/edenaiToken';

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

    const params = {
        providers: providers,
        text: text,
        chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
        previous_history: previousHistory,
        temperature: temperature,
        max_tokens: maxTokens,
    };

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
            endpoint = EDENAI_ENDPOINTS.MULTIMODAL_CHAT;

            const isFileObject = file instanceof File;

            if (isFileObject) {
                const mimeType = file.type;
                if (!mimeType || !mimeType.startsWith('image/')) {
                    throw new Error('Only image files are supported (PNG, JPG, GIF, WebP). PDF and document support is not available for multimodal chat.');
                }

                const base64Data = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        const result = reader.result.split(',')[1];
                        resolve(result);
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });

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

                const messages = [];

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

                messages.push({
                    role: 'user',
                    content: contentArray
                });

                const params = {
                    providers: [providers],
                    messages: messages,
                    chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                    temperature: temperature,
                    max_tokens: maxTokens,
                    response_as_dict: true,
                    attributes_as_list: false,
                    show_base_64: true,
                    show_original_response: false,
                };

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
                const mimeType = file.split(';')[0].split(':')[1];
                const isImage = mimeType && mimeType.startsWith('image/');

                if (!isImage) {
                    throw new Error('Screenshot must be an image format.');
                }

                const base64Data = file.split(',')[1];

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

                const messages = [];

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

                messages.push({
                    role: 'user',
                    content: contentArray
                });

                const params = {
                    providers: [providers],
                    messages: messages,
                    chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                    temperature: temperature,
                    max_tokens: maxTokens,
                    response_as_dict: true,
                    attributes_as_list: false,
                    show_base_64: true,
                    show_original_response: false,
                };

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
            endpoint = EDENAI_ENDPOINTS.TEXT_CHAT;

            const params = {
                providers: providers,
                text: text,
                chatbot_global_action: 'You are Kivoe, a helpful AI assistant with vision capabilities. You help users with their questions based on both text and visual context. IMPORTANT: After your response, add the separator "//////JSON" on a new line, followed by a JSON object with at least 2 suggested follow-up actions. Format: [your normal response]\n//////JSON\n{"suggestions": [{"id": "unique_id", "label": "Short action label", "action": "followup_query", "payload": {"query": "the follow-up question"}}]}. Action types: followup_query (sends a new query), open_app (opens an application), run_command (runs a system command). Everything after //////JSON will not be displayed to the user.',
                previous_history: previousHistory,
                temperature: temperature,
                max_tokens: maxTokens,
            };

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

        const providerKey = Object.keys(data)[0];
        const providerData = data[providerKey];

        if (providerData?.status === 'success' && providerData?.generated_text) {
            return providerData.generated_text;
        }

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

export const validateScreenshot = (base64Image) => {
    if (!base64Image) return false;

    const base64Regex = /^data:image\/(png|jpeg|jpg|gif|webp);base64,/;
    if (!base64Regex.test(base64Image)) {
        console.error('Invalid image format. Must be base64 encoded image.');
        return false;
    }

    const sizeInBytes = (base64Image.length * 3) / 4;
    const maxSizeInBytes = 10 * 1024 * 1024;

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
