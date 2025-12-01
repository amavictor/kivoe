import { memo } from "react";

export const GestureRecognition = memo(({ accuracy = 0, latency = 0, frameRate = 0, isActive = false }) => {
    const getPercentageColor = (value) => {
        if (value >= 80) return "text-green-500";
        if (value >= 50) return "text-yellow-500";
        return "text-red-500";
    };

    const getStrokeColor = (value) => {
        if (value >= 80) return "#22c55e";
        if (value >= 50) return "#eab308";
        return "#ef4444";
    };

    const CircularProgress = ({ percentage, size = 120 }) => {
        const strokeWidth = 8;
        const radius = (size - strokeWidth) / 2;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percentage / 100) * circumference;

        return (
            <div className="relative !mt-4" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="transform -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        className="text-border"
                    />
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={getStrokeColor(percentage)}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-2xl font-bold ${getPercentageColor(percentage)}`}>
                        {percentage}%
                    </span>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full bg-main-gray rounded-xl !p-4">
            <h6 className="text-sm font-bold mb-4">Gesture Recognition</h6>

            <div className="flex flex-col items-center justify-center py-6">
                <CircularProgress percentage={accuracy} />
            </div>

            <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                    <span className="text-xs">Accuracy</span>
                    <span className="text-xs font-medium text-white">{accuracy}</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs">Latency</span>
                    <span className="text-xs font-medium text-white">{latency}ms</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs">Frame Rate</span>
                    <span className="text-xs font-medium text-white">{frameRate} fps</span>
                </div>
            </div>
        </div>
    );
});

GestureRecognition.displayName = "GestureRecognition";
