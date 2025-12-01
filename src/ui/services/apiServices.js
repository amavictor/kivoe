/**
 * API Service Registry
 * Defines all external services and their configurations
 */

export const API_SERVICES = {
    // Your main app backend
    APP: {
        name: 'APP',
        baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000/api',
        requiresAuth: true,
        timeout: 30000,
    },

    // Eleven Labs Text-to-Speech
    ELEVENLABS: {
        name: 'ELEVENLABS',
        baseURL: 'https://api.elevenlabs.io/v1',
        requiresAuth: true,
        authType: 'api-key', // Uses xi-api-key header
        timeout: 60000,
    },

    // Cloudinary for media uploads
    CLOUDINARY: {
        name: 'CLOUDINARY',
        baseURL: `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME || ''}`,
        requiresAuth: false,
        timeout: 120000,
    },

    // Example: News API (from your old code)
    NEWS: {
        name: 'NEWS',
        baseURL: 'https://api-newsapp.yebox.net/v1',
        requiresAuth: true,
        timeout: 30000,
    },
};

/**
 * Get service configuration by name
 * @param {string} serviceName - Service name from API_SERVICES
 * @returns {Object} Service configuration
 */
export const getServiceConfig = (serviceName = 'APP') => {
    const service = API_SERVICES[serviceName];

    if (!service) {
        console.warn(`[API] Unknown service: ${serviceName}, falling back to APP`);
        return API_SERVICES.APP;
    }

    return service;
};
