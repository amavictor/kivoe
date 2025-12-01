/**
 * useVosk Hook
 * React hook for Vosk speech recognition
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { voskService } from '../services/voskService';
import { DEFAULT_MODEL } from '../config/voskModels';

export const useVosk = ({ modelUrl = DEFAULT_MODEL.url, autoInitialize = true } = {}) => {
    const [isInitialized, setIsInitialized] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [partialTranscript, setPartialTranscript] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [loadingStatus, setLoadingStatus] = useState('');
    const serviceRef = useRef(voskService);

    // Initialize model
    const initialize = useCallback(async () => {
        if (isInitialized) {
            console.log('[useVosk] Already initialized');
            return { success: true };
        }

        setIsLoading(true);
        setError(null);
        setLoadingProgress(0);
        setLoadingStatus('Initializing...');

        try {
            await serviceRef.current.initialize(modelUrl, (progress, status) => {
                setLoadingProgress(progress);
                setLoadingStatus(status);
            });
            setIsInitialized(true);
            console.log('[useVosk] Initialized successfully');
            return { success: true };
        } catch (err) {
            console.error('[useVosk] Initialization error:', err);
            setError(err.message || 'Failed to initialize Vosk');
            return { success: false, error: err };
        } finally {
            setIsLoading(false);
        }
    }, [isInitialized, modelUrl]);

    // Start listening
    const startListening = useCallback(async () => {
        if (!isInitialized) {
            const initResult = await initialize();
            if (!initResult.success) {
                return;
            }
        }

        if (isListening) {
            console.warn('[useVosk] Already listening');
            return;
        }

        setError(null);
        setTranscript('');
        setPartialTranscript('');

        try {
            await serviceRef.current.startListening({
                onResult: (result) => {
                    console.log('[useVosk] Final result:', result);
                    if (result.text) {
                        setTranscript(prev => (prev ? prev + ' ' + result.text : result.text).trim());
                        setPartialTranscript('');
                    }
                },
                onPartial: (partial) => {
                    console.log('[useVosk] Partial result:', partial);
                    if (partial.partial) {
                        setPartialTranscript(partial.partial);
                    }
                },
                onError: (err) => {
                    console.error('[useVosk] Recognition error:', err);
                    setError(err.message || 'Recognition error');
                    setIsListening(false);
                }
            });

            setIsListening(true);
        } catch (err) {
            console.error('[useVosk] Error starting listening:', err);
            setError(err.message || 'Failed to start listening');
        }
    }, [isInitialized, isListening, initialize]);

    // Stop listening
    const stopListening = useCallback(async () => {
        if (!isListening) {
            console.warn('[useVosk] Not currently listening');
            return;
        }

        try {
            await serviceRef.current.stopListening();
            setIsListening(false);
        } catch (err) {
            console.error('[useVosk] Error stopping listening:', err);
            setError(err.message || 'Failed to stop listening');
        }
    }, [isListening]);

    // Reset transcript
    const resetTranscript = useCallback(() => {
        setTranscript('');
        setPartialTranscript('');
    }, []);

    // Auto-initialize on mount if enabled
    useEffect(() => {
        if (autoInitialize && !isInitialized && !isLoading) {
            initialize();
        }
    }, [autoInitialize, isInitialized, isLoading, initialize]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (serviceRef.current.isCurrentlyListening()) {
                serviceRef.current.stopListening();
            }
        };
    }, []);

    return {
        isInitialized,
        isListening,
        isLoading,
        loadingProgress,
        loadingStatus,
        transcript,
        partialTranscript,
        error,
        initialize,
        startListening,
        stopListening,
        resetTranscript
    };
};

export default useVosk;
