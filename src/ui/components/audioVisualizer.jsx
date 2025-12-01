import React, { useEffect, useRef } from 'react';

export const AudioVisualizer = ({ stream, isActive }) => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const analyserRef = useRef(null);
    const audioContextRef = useRef(null);

    useEffect(() => {
        if (!stream || !isActive) {
            // Stop animation and show static bars
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            return;
        }

        // Set up Web Audio API
        audioContextRef.current = new AudioContext();
        const analyser = audioContextRef.current.createAnalyser();
        const source = audioContextRef.current.createMediaStreamSource(stream);

        analyser.fftSize = 32; // Small FFT size for 16 bars
        source.connect(analyser);
        analyserRef.current = analyser;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animationRef.current = requestAnimationFrame(draw);

            analyser.getByteFrequencyData(dataArray);

            const barCount = 8;
            const barWidth = 4;
            const gap = 8;
            const canvasWidth = (barWidth + gap) * barCount;
            const canvasHeight = 48;

            canvas.width = canvasWidth;
            canvas.height = canvasHeight;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            for (let i = 0; i < barCount; i++) {
                const value = dataArray[i] || 0;
                const barHeight = (value / 255) * canvasHeight;
                const x = i * (barWidth + gap);
                const y = canvasHeight - barHeight;

                // Purple gradient
                const gradient = ctx.createLinearGradient(0, y, 0, canvasHeight);
                gradient.addColorStop(0, '#A78BFA');
                gradient.addColorStop(1, '#8B5CF6');

                ctx.fillStyle = gradient;
                ctx.fillRect(x, y, barWidth, barHeight);
            }
        };

        draw();

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, [stream, isActive]);

    return (
        <div className="flex items-center justify-center !pb-10">
            {isActive ? (
                <canvas ref={canvasRef} className="h-12" />
            ) : (
                <div className="flex !gap-1 items-end h-12">
                    {[20, 28, 24, 36, 32, 28, 24, 20].map((height, i) => (
                        <div
                            key={i}
                            className="w-1 bg-text/20 rounded-full"
                            style={{ height: `${height/2}px` }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
