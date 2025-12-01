import { memo, useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { Video, VideoOff } from "lucide-react";

export const VideoFeed = memo(forwardRef(({ isActive = false, onStatusChange }, ref) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [hasPermission, setHasPermission] = useState(null);
    const [error, setError] = useState(null);

    // Expose refs to parent component
    useImperativeHandle(ref, () => ({
        get video() {
            return videoRef.current;
        },
        get canvas() {
            return canvasRef.current;
        },
    }));

    useEffect(() => {
        let currentStream = null;

        const startCamera = async () => {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        facingMode: "user"
                    },
                    audio: false
                });

                currentStream = mediaStream;
                setStream(mediaStream);
                setHasPermission(true);
                setError(null);

                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }

                if (onStatusChange) {
                    onStatusChange({ hasPermission: true, isActive: true });
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                setHasPermission(false);
                setError(err.message);

                if (onStatusChange) {
                    onStatusChange({ hasPermission: false, isActive: false, error: err.message });
                }
            }
        };

        const stopCamera = () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => {
                    track.stop();
                    console.log('[VideoFeed] Camera track stopped');
                });
                currentStream = null;
                setStream(null);

                if (videoRef.current) {
                    videoRef.current.srcObject = null;
                }

                if (onStatusChange) {
                    onStatusChange({ hasPermission: true, isActive: false });
                }
            }
        };

        if (isActive) {
            startCamera();
        } else {
            stopCamera();
        }

        return () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    }, [isActive, onStatusChange]);

    const requestPermission = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            setStream(mediaStream);
            setHasPermission(true);
            setError(null);

            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }

            if (onStatusChange) {
                onStatusChange({ hasPermission: true, isActive: true });
            }
        } catch (err) {
            console.error("Error requesting camera permission:", err);
            setHasPermission(false);
            setError(err.message);

            if (onStatusChange) {
                onStatusChange({ hasPermission: false, isActive: false, error: err.message });
            }
        }
    };

    if (hasPermission === false) {
        return (
            <div className="w-full h-full bg-main-gray rounded-xl flex flex-col items-center justify-center gap-4 p-6">
                <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center">
                    <VideoOff size={32} className="text-text" />
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">Camera Access Required</h3>
                    <p className="text-sm text-text/70 mb-4">
                        {error || "Please grant camera permission to use video communication features"}
                    </p>
                    <button
                        onClick={requestPermission}
                        className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                        Grant Access
                    </button>
                </div>
            </div>
        );
    }

    if (!isActive) {
        return (
            <div className="w-full h-full bg-main-gray rounded-xl flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center">
                    <Video size={32} className="text-primary" />
                </div>
            </div>
        );
    }

    return (
        <div className="w-full !h-full bg-main-gray rounded-xl overflow-hidden relative">
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
            />
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full pointer-events-none"
            />
            {stream && (
                <div className="absolute top-3 left-3 !px-3 !py-1.5 bg-green-500/20 border border-green-500 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-green-500 font-medium">Live</span>
                </div>
            )}
        </div>
    );
}));
VideoFeed.displayName = "VideoFeed";
