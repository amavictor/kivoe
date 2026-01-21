import Cookies from 'js-cookie';

const EDENAI_TOKEN_KEY = 'edenai_api_token';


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

export const getEdenAIToken = () => {
    try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYjRjNDg3NTQtODdjZi00ZmE3LThiYjMtNmI1YzExOGM3NDg0IiwidHlwZSI6ImFwaV90b2tlbiJ9.gOKsz8yunSmmptvPuO4Kxtg4rZcve6nRTbBCgrPKBL4';
        if (!token && import.meta.env.VITE_EDENAI_API_KEY) {
            return import.meta.env.VITE_EDENAI_API_KEY;
        }

        return token || null;
    } catch (error) {
        console.error('Failed to retrieve Eden AI token:', error);
        return null;
    }
};

export const removeEdenAIToken = () => {
    try {
        Cookies.remove(EDENAI_TOKEN_KEY);
        return true;
    } catch (error) {
        console.error('Failed to remove Eden AI token:', error);
        return false;
    }
};

export const hasEdenAIToken = () => {
    return !!getEdenAIToken();
};

if (import.meta.env.VITE_EDENAI_API_KEY && !getEdenAIToken()) {
    setEdenAIToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYjRjNDg3NTQtODdjZi00ZmE3LThiYjMtNmI1YzExOGM3NDg0IiwidHlwZSI6InNhbmRib3hfYXBpX3Rva2VuIn0.nEesH4cMrLgkmCTv3CMCkTXvKHFAKiEI-FOoW4DPVGs');
}

export default {
    setEdenAIToken,
    getEdenAIToken,
    removeEdenAIToken,
    hasEdenAIToken,
};
