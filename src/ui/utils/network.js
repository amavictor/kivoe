import axios from 'axios';
import { getServiceConfig } from './apiServices';

/**
 * API Network Layer
 * Multi-service support with automatic auth injection
 * Uses Electron cookies API directly
 */

/**
 * Get cookie value from Electron
 */
const getCookie = async (name) => {
    try {
        if (!window.electron?.cookies) {
            return null;
        }
        const cookies = await window.electron.cookies.get({ name });
        return cookies && cookies.length > 0 ? cookies[0].value : null;
    } catch (error) {
        console.error('[Cookies] Error getting cookie:', error);
        return null;
    }
};

/**
 * Get auth token from Electron cookies
 */
const getAuthToken = async () => {
    try {
        const token = await getCookie('app_token');
        return token;
    } catch (error) {
        console.error('[Auth] Error getting auth token:', error);
        return null;
    }
};

/**
 * Create an axios client for a specific service
 */
const createClient = (serviceName = 'APP') => {
    const config = getServiceConfig(serviceName);

    const client = axios.create({
        baseURL: config.baseURL,
        timeout: config.timeout,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
    });

    // Request interceptor - Add authentication
    client.interceptors.request.use(
        async (requestConfig) => {
            if (!config.requiresAuth) {
                return requestConfig;
            }

            // Handle different auth types
            if (config.authType === 'api-key') {
                const apiKey = await getCookie(serviceName.toLowerCase() + '_api_key');
                if (apiKey) {
                    requestConfig.headers['xi-api-key'] = apiKey;
                }
            } else {
                // Default: Bearer token auth
                const token = await getAuthToken();
                if (token) {
                    requestConfig.headers.Authorization = 'Bearer ' + token;
                }
            }

            // Log in development
            if (import.meta.env.DEV) {
                console.log('[' + serviceName + '] ' + requestConfig.method?.toUpperCase() + ' ' + requestConfig.url);
            }

            return requestConfig;
        },
        (error) => {
            console.error('[' + serviceName + '] Request error:', error);
            return Promise.reject(error);
        }
    );

    // Response interceptor - Handle errors
    client.interceptors.response.use(
        (response) => {
            const contentType = response.headers['content-type'];
            if (contentType?.includes('text/html') && !contentType?.includes('application/json')) {
                console.error('[' + serviceName + '] Invalid response type:', contentType);
                throw new Error('Server returned HTML instead of JSON');
            }
            return response;
        },
        async (error) => {
            console.error('[' + serviceName + '] Response error:', {
                status: error.response?.status,
                message: error.message,
                url: error.config?.url,
            });

            // Handle 401 for main app
            if (serviceName === 'APP' && error.response?.status === 401) {
                // Remove auth token on unauthorized
                if (window.electron?.cookies) {
                    await window.electron.cookies.remove({
                        url: 'http://localhost',
                        name: 'app_token',
                    });
                }
                window.location.href = '/login';
            }

            return Promise.reject(error);
        }
    );

    return client;
};

// Cache clients for reuse
const clientCache = {};

/**
 * Get or create a client for a service
 */
const getClient = (serviceName = 'APP') => {
    if (!clientCache[serviceName]) {
        clientCache[serviceName] = createClient(serviceName);
    }
    return clientCache[serviceName];
};

/**
 * Make an API request
 * @param {Object} options - Axios request config
 * @param {string} serviceName - Service to use (default: 'APP')
 * @returns {Promise} Response data
 */
export const request = async (options, serviceName = 'APP') => {
    try {
        const client = getClient(serviceName);
        const response = await client(options);
        return response?.data?.data || response?.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};



// Export clients for advanced usage
export { getClient };
