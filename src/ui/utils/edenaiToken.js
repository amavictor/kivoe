import Cookies from 'js-cookie';

const EDENAI_TOKEN_KEY = 'edenai_api_token';

/**
 * Store Eden AI API token in cookies
 * @param {string} token - The Eden AI API token
 */
export const setEdenAIToken = (token) => {
    try {
        Cookies.set(EDENAI_TOKEN_KEY, token, {
            expires: 365, // 1 year
            secure: true,
            sameSite: 'strict'
        });
        return true;
    } catch (error) {
        console.error('Failed to store Eden AI token:', error);
        return false;
    }
};

/**
 * Retrieve Eden AI API token from cookies
 * @returns {string|null} The stored token or null
 */
export const getEdenAIToken = () => {
    try {
        // Try to get from cookie first
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYjRjNDg3NTQtODdjZi00ZmE3LThiYjMtNmI1YzExOGM3NDg0IiwidHlwZSI6ImFwaV90b2tlbiJ9.gOKsz8yunSmmptvPuO4Kxtg4rZcve6nRTbBCgrPKBL4';

        // Fallback to environment variable
        if (!token && import.meta.env.VITE_EDENAI_API_KEY) {
            return import.meta.env.VITE_EDENAI_API_KEY;
        }

        return token || null;
    } catch (error) {
        console.error('Failed to retrieve Eden AI token:', error);
        return null;
    }
};

/**
 * Remove Eden AI API token from cookies
 */
export const removeEdenAIToken = () => {
    try {
        Cookies.remove(EDENAI_TOKEN_KEY);
        return true;
    } catch (error) {
        console.error('Failed to remove Eden AI token:', error);
        return false;
    }
};

/**
 * Check if Eden AI token exists
 * @returns {boolean}
 */
export const hasEdenAIToken = () => {
    return !!getEdenAIToken();
};

// Initialize token from env if not already stored
if (import.meta.env.VITE_EDENAI_API_KEY && !getEdenAIToken()) {
    // setEdenAIToken(import.meta.env.VITE_EDENAI_API_KEY);
    setEdenAIToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYjRjNDg3NTQtODdjZi00ZmE3LThiYjMtNmI1YzExOGM3NDg0IiwidHlwZSI6InNhbmRib3hfYXBpX3Rva2VuIn0.nEesH4cMrLgkmCTv3CMCkTXvKHFAKiEI-FOoW4DPVGs');
}

export default {
    setEdenAIToken,
    getEdenAIToken,
    removeEdenAIToken,
    hasEdenAIToken,
};
