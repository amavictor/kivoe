// Audio transcription is not available
// Speech recognition libraries have been removed from this project

export const transcribeAudio = async (app, audioData) => {
    console.log('⚠️ Audio transcription is not available.');
    console.log('Speech recognition libraries have been removed from this project.');

    return {
        success: false,
        error: 'Speech recognition not available. Libraries have been removed.'
    };
}
