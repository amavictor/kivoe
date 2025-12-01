import React from 'react';

export const ProgressBar = ({ progress = 0, label = '', className = '' }) => {
    const percentage = Math.min(100, Math.max(0, progress));

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-text/80">{label}</span>
                    <span className="text-sm font-medium text-text">{percentage.toFixed(0)}%</span>
                </div>
            )}
            <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-500 transition-all duration-300 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
