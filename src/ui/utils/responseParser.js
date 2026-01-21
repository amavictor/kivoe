const SEPARATOR = '//////JSON';

const improveReadability = (text) => {
    if (!text) return text;

    return text
        .replace(/\n\n/g, '___DOUBLE_NEWLINE___')
        .replace(/\n/g, '\n\n')
        .replace(/___DOUBLE_NEWLINE___/g, '\n\n');
};


export const parseAIResponse = (response) => {
    if (!response) {
        return { message: '', suggestions: [] };
    }

    const separatorIndex = response.indexOf(SEPARATOR);

    if (separatorIndex === -1) {
        const formattedMessage = improveReadability(response.trim());
        return { message: formattedMessage, suggestions: [] };
    }
    const rawMessage = response.substring(0, separatorIndex).trim();
    const jsonPart = response.substring(separatorIndex + SEPARATOR.length).trim();

    const message = improveReadability(rawMessage);

    let suggestions = [];
    try {
        const parsed = JSON.parse(jsonPart);
        suggestions = parsed.suggestions || [];
    } catch (error) {
        console.warn('Failed to parse suggestions JSON:', error);
    }

    return { message, suggestions };
};

export default parseAIResponse;
