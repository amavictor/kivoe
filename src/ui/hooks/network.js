import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query';

export const useApiReceive = (key, fn, options, serviceName = 'APP') => {
    return useQuery({
        queryKey: [...key, serviceName],
        queryFn: fn,
        cacheTime: Infinity,
        ...options,
    });
};

export const useApiSend = (fn, success, error, invalidateKey, options, serviceName = 'APP') => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: fn,
        onSuccess: (data) => {
            if (invalidateKey) {
                invalidateKey.forEach((key) => {
                    queryClient.invalidateQueries(key);
                });
            }

            if (success) {
                success(data);
            }
        },
        onError: error,
        retry: 1,
        ...options,
    });
};
