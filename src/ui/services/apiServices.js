export const API_SERVICES = {
    APP: {
        name: 'APP',
        baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000/api',
        requiresAuth: true,
        timeout: 30000,
    },

    ELEVENLABS: {
        name: 'ELEVENLABS',
        baseURL: 'https://api.elevenlabs.io/v1',
        requiresAuth: true,
        authType: 'api-key',
        timeout: 60000,
    },

    CLOUDINARY: {
        name: 'CLOUDINARY',
        baseURL: `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME || ''}`,
        requiresAuth: false,
        timeout: 120000,
    },

    NEWS: {
        name: 'NEWS',
        baseURL: 'https://api-newsapp.yebox.net/v1',
        requiresAuth: true,
        timeout: 30000,
    },
};

export const getServiceConfig = (serviceName = 'APP') => {
    const service = API_SERVICES[serviceName];

    if (!service) {
        console.warn(`[API] Unknown service: ${serviceName}, falling back to APP`);
        return API_SERVICES.APP;
    }

    return service;
};
