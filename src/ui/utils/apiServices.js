/**
 * API Services Configuration
 * Define different service endpoints and their auth requirements
 */

const API_SERVICES = {
    APP: {
        baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
        timeout: 30000,
        requiresAuth: true,
        authType: 'bearer', // 'bearer' or 'api-key'
    },
    ELEVENLABS: {
        baseURL: 'https://api.elevenlabs.io/v1',
        timeout: 60000,
        requiresAuth: true,
        authType: 'api-key',
    },
    GOOGLE: {
        baseURL: 'https://generativelanguage.googleapis.com/v1beta',
        timeout: 60000,
        requiresAuth: true,
        authType: 'api-key',
    },
};

/**
 * Get configuration for a specific service
 * @param {string} serviceName - Name of the service
 * @returns {Object} Service configuration
 */
export const getServiceConfig = (serviceName = 'APP') => {
    const config = API_SERVICES[serviceName];

    if (!config) {
        console.warn(`[API] Unknown service: ${serviceName}, using APP defaults`);
        return API_SERVICES.APP;
    }

    return config;
};

/**
 * Get all available services
 * @returns {Array<string>} List of service names
 */
export const getAvailableServices = () => {
    return Object.keys(API_SERVICES);
};

/**
 * Add or update a service configuration
 * @param {string} serviceName - Name of the service
 * @param {Object} config - Service configuration
 */
export const registerService = (serviceName, config) => {
    API_SERVICES[serviceName] = {
        timeout: 30000,
        requiresAuth: false,
        authType: 'bearer',
        ...config,
    };
};

export default {
    getServiceConfig,
    getAvailableServices,
    registerService,
};
