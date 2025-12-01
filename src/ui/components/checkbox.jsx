import React from "react";

export const Checkbox = ({ checked = false, onChange, disabled = false, className = "" }) => {
    return (
        <div
            className={`relative w-5 h-5 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            onClick={() => !disabled && onChange && onChange(!checked)}
        >
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => !disabled && onChange && onChange(e.target.checked)}
                disabled={disabled}
                className="sr-only"
            />
            <div
                className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    checked
                        ? 'bg-primary border-primary'
                        : 'bg-transparent border-native-gray'
                }`}
            >
                {checked && (
                    <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </div>
        </div>
    );
};
