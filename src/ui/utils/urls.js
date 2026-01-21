export const EDENAI_BASE_URL = 'https://api.edenai.run/v2';

export const EDENAI_ENDPOINTS = {
    TEXT_CHAT: `${EDENAI_BASE_URL}/text/chat`,
    MULTIMODAL_CHAT: `${EDENAI_BASE_URL}/multimodal/chat`,
    IMAGE_OBJECT_DETECTION: `${EDENAI_BASE_URL}/image/object_detection`,
    IMAGE_EXPLICIT_CONTENT: `${EDENAI_BASE_URL}/image/explicit_content_detection`,
    TEXT_TO_SPEECH: `${EDENAI_BASE_URL}/audio/text_to_speech`,
    SPEECH_TO_TEXT: `${EDENAI_BASE_URL}/audio/speech_to_text_async`,
    TRANSLATION: `${EDENAI_BASE_URL}/translation/automatic_translation`,
    INFO_PROVIDERS: `${EDENAI_BASE_URL}/info/providers`,
};

export const buildAsyncGetEndpoint = (feature, subfeature, publicId) => {
    return `${EDENAI_BASE_URL}/${feature}/${subfeature}/${publicId}`;
};

export default {
    EDENAI_BASE_URL,
    EDENAI_ENDPOINTS,
    buildAsyncGetEndpoint,
};
