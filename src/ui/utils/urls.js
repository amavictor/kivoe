/**
 * API URLs and Endpoints
 */

// Eden AI Base URL
export const EDENAI_BASE_URL = 'https://api.edenai.run/v2';

// Eden AI Endpoints
export const EDENAI_ENDPOINTS = {
    // Text Chat (text-only)
    TEXT_CHAT: `${EDENAI_BASE_URL}/text/chat`,

    // Multimodal Chat (with image/file support)
    MULTIMODAL_CHAT: `${EDENAI_BASE_URL}/multimodal/chat`,

    // Image Analysis
    IMAGE_OBJECT_DETECTION: `${EDENAI_BASE_URL}/image/object_detection`,
    IMAGE_EXPLICIT_CONTENT: `${EDENAI_BASE_URL}/image/explicit_content_detection`,

    // Audio
    TEXT_TO_SPEECH: `${EDENAI_BASE_URL}/audio/text_to_speech`,
    SPEECH_TO_TEXT: `${EDENAI_BASE_URL}/audio/speech_to_text_async`,

    // Translation
    TRANSLATION: `${EDENAI_BASE_URL}/translation/automatic_translation`,

    // Info
    INFO_PROVIDERS: `${EDENAI_BASE_URL}/info/providers`,
};

// Helper to build async GET endpoint
export const buildAsyncGetEndpoint = (feature, subfeature, publicId) => {
    return `${EDENAI_BASE_URL}/${feature}/${subfeature}/${publicId}`;
};

export default {
    EDENAI_BASE_URL,
    EDENAI_ENDPOINTS,
    buildAsyncGetEndpoint,
};
