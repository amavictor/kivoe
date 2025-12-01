/**
 * Response Parser Utility
 * Extracts visible message and suggestions from AI response
 */

const SEPARATOR = '//////JSON';

/**
 * Improve message readability by adding extra line breaks
 * @param {string} text - Message text
 * @returns {string} Formatted text with better spacing
 */
const improveReadability = (text) => {
    if (!text) return text;

    // Replace single newlines with double newlines for better spacing
    // But preserve code blocks (triple backticks) and existing double newlines
    return text
        .replace(/\n\n/g, '___DOUBLE_NEWLINE___') // Temporarily mark existing double newlines
        .replace(/\n/g, '\n\n') // Convert single newlines to double
        .replace(/___DOUBLE_NEWLINE___/g, '\n\n'); // Restore original double newlines
};

/**
 * Parse AI response to extract message and suggestions
 * @param {string} response - Raw AI response
 * @returns {{message: string, suggestions: Array}} Parsed response
 */
export const parseAIResponse = (response) => {
    if (!response) {
        return { message: '', suggestions: [] };
    }

    // Check if response contains the separator
    const separatorIndex = response.indexOf(SEPARATOR);

    if (separatorIndex === -1) {
        // No separator found, return entire response as message
        const formattedMessage = improveReadability(response.trim());
        return { message: formattedMessage, suggestions: [] };
    }

    // Split at separator
    const rawMessage = response.substring(0, separatorIndex).trim();
    const jsonPart = response.substring(separatorIndex + SEPARATOR.length).trim();

    // Improve message readability
    const message = improveReadability(rawMessage);

    // Try to parse the JSON part
    let suggestions = [];
    try {
        const parsed = JSON.parse(jsonPart);
        suggestions = parsed.suggestions || [];
    } catch (error) {
        console.warn('Failed to parse suggestions JSON:', error);
        // If JSON parsing fails, just return the message
    }

    return { message, suggestions };
};

export default parseAIResponse;
