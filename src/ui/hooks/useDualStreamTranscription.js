import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { dualStreamAudioService, STT_MODE } from '../services/dualStreamAudioService';
import { webSocketService } from '../services/webSocketService';
import {
    setIsTranscribing,
    setTranscriptionStatus,
    addTranscriptMessage,
    clearTranscript
} from '../redux/reducers/assistantReducer';

export const useDualStreamTranscription = () => {
    const dispatch = useDispatch();
    const { listening, isTranscribing } = useSelector((state) => state.assistant);
    const { speechToText } = useSelector((state) => state.settings);
    const isStartingRef = useRef(false);

    // Map settings model to STT_MODE
    const getSttMode = useCallback(() => {
        const model = speechToText?.model || 'vosk';
        switch (model) {
            case 'eden_ai_nova3':
                return STT_MODE.EDEN_AI_NOVA3;
            case 'eden_ai_openai':
                return STT_MODE.EDEN_AI_OPENAI;
            default:
                return STT_MODE.VOSK;
        }
    }, [speechToText?.model]);

    const handleTranscriptUpdate = useCallback((transcriptData) => {
        dispatch(addTranscriptMessage(transcriptData));

        // Send transcript to other meeting participants via WebSocket
        if (webSocketService.isConnected() && !transcriptData.isPartial) {
            webSocketService.sendTranscript(
                transcriptData.source,
                transcriptData.text,
                transcriptData.isPartial
            );
        }
    }, [dispatch]);

    const handleError = useCallback((error) => {
        console.error('[useDualStreamTranscription] Error:', error);
        dispatch(setTranscriptionStatus('error'));
        dispatch(setIsTranscribing(false));

        // Show user-friendly error message based on error type
        if (error.message.includes('Screen Recording permission')) {
            alert('Screen Recording permission is required to capture system audio.\n\nPlease go to:\nSystem Preferences > Privacy & Security > Screen Recording\n\nEnable permission for Kivoe, then restart the app.');
        } else if (error.message.includes('microphone')) {
            alert('Microphone access is required for transcription.\n\nPlease grant microphone permission and try again.');
        } else {
            alert(`Transcription error: ${error.message}`);
        }
    }, [dispatch]);

    const handleStatusChange = useCallback((status) => {
        dispatch(setTranscriptionStatus(status));
    }, [dispatch]);

    const startTranscription = useCallback(async () => {
        if (isStartingRef.current || isTranscribing) {
            console.log('[useDualStreamTranscription] Already starting or active');
            return;
        }

        isStartingRef.current = true;

        try {
            dispatch(setIsTranscribing(true));

            const sttMode = getSttMode();
            console.log('[useDualStreamTranscription] Starting with STT mode:', sttMode);

            await dualStreamAudioService.start({
                onTranscriptUpdate: handleTranscriptUpdate,
                onError: handleError,
                onStatusChange: handleStatusChange,
                sttMode
            });

            console.log('[useDualStreamTranscription] Transcription started successfully');
        } catch (error) {
            console.error('[useDualStreamTranscription] Failed to start:', error);
            handleError(error);
        } finally {
            isStartingRef.current = false;
        }
    }, [isTranscribing, dispatch, handleTranscriptUpdate, handleError, handleStatusChange, getSttMode]);

    const stopTranscription = useCallback(async () => {
        if (!isTranscribing) {
            console.log('[useDualStreamTranscription] Not transcribing');
            return;
        }

        try {
            await dualStreamAudioService.stop();
            dispatch(setIsTranscribing(false));
            dispatch(setTranscriptionStatus('stopped'));
            console.log('[useDualStreamTranscription] Transcription stopped');
        } catch (error) {
            console.error('[useDualStreamTranscription] Error stopping:', error);
        }
    }, [isTranscribing, dispatch]);

    const clearTranscriptHistory = useCallback(() => {
        dispatch(clearTranscript());
    }, [dispatch]);

    // Effect to handle listening state changes
    useEffect(() => {
        if (listening && !isTranscribing) {
            startTranscription();
        } else if (!listening && isTranscribing) {
            stopTranscription();
        }
    }, [listening, isTranscribing, startTranscription, stopTranscription]);

    // Effect to restart transcription when STT model changes
    const previousModelRef = useRef(speechToText?.model);
    useEffect(() => {
        const currentModel = speechToText?.model || 'vosk';
        const previousModel = previousModelRef.current;

        // If model changed and we're currently transcribing, restart with new model
        if (previousModel !== currentModel && isTranscribing) {
            console.log(`[useDualStreamTranscription] STT model changed from ${previousModel} to ${currentModel}, restarting...`);

            // Stop and restart with new mode
            const restartWithNewMode = async () => {
                await dualStreamAudioService.stop();
                dispatch(setTranscriptionStatus('loading_model'));

                const newSttMode = getSttMode();
                await dualStreamAudioService.start({
                    onTranscriptUpdate: handleTranscriptUpdate,
                    onError: handleError,
                    onStatusChange: handleStatusChange,
                    sttMode: newSttMode
                });
            };

            restartWithNewMode().catch(handleError);
        }

        previousModelRef.current = currentModel;
    }, [speechToText?.model, isTranscribing, getSttMode, handleTranscriptUpdate, handleError, handleStatusChange, dispatch]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (isTranscribing) {
                dualStreamAudioService.stop();
            }
        };
    }, []);

    return {
        isTranscribing,
        startTranscription,
        stopTranscription,
        clearTranscriptHistory
    };
};
