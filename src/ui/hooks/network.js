import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query';

/**
 * React Query hook for GET requests
 * @param {Array} key - Query key
 * @param {Function} fn - Async function that returns data
 * @param {Object} options - React Query options
 * @param {string} serviceName - API service to use (default: 'APP')
 * @returns {Object} React Query result
 */
export const useApiReceive = (key, fn, options, serviceName = 'APP') => {
    return useQuery({
        queryKey: [...key, serviceName], // Include service in key for proper caching
        queryFn: fn,
        cacheTime: Infinity,
        ...options,
    });
};

/**
 * React Query hook for POST/PUT/DELETE requests
 * @param {Function} fn - Async mutation function
 * @param {Function} success - Success callback
 * @param {Function} error - Error callback
 * @param {Array} invalidateKey - Keys to invalidate on success
 * @param {Object} options - React Query mutation options
 * @param {string} serviceName - API service to use (default: 'APP')
 * @returns {Object} React Query mutation result
 */
export const useApiSend = (fn, success, error, invalidateKey, options, serviceName = 'APP') => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: fn,
        onSuccess: (data) => {
            // Invalidate queries
            if (invalidateKey) {
                invalidateKey.forEach((key) => {
                    queryClient.invalidateQueries(key);
                });
            }

            // Call success callback
            if (success) {
                success(data);
            }
        },
        onError: error,
        retry: 1,
        ...options,
    });
};
