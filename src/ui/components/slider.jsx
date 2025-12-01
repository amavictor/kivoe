import React from "react";

export const Slider = ({
    value = 50,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    className = "",
}) => {
    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className={`relative w-full ${className}`}>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange && onChange(Number(e.target.value))}
                disabled={disabled}
                className="slider-input"
                style={{
                    background: `linear-gradient(to right, var(--primary-color) 0%, var(--primary-color) ${percentage}%, var(--color-main-gray) ${percentage}%, var(--color-main-gray) 100%)`,
                }}
            />
            <style jsx>{`
                .slider-input {
                    width: 100%;
                    height: 6px;
                    border-radius: 10px;
                    outline: none;
                    -webkit-appearance: none;
                    appearance: none;
                    cursor: pointer;
                }

                .slider-input:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .slider-input::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--primary-color);
                    cursor: pointer;
                    border: 2px solid white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                    transition: transform 0.15s ease;
                }

                .slider-input::-webkit-slider-thumb:hover {
                    transform: scale(1.1);
                }

                .slider-input::-webkit-slider-thumb:active {
                    transform: scale(0.95);
                }

                .slider-input::-moz-range-thumb {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--primary-color);
                    cursor: pointer;
                    border: 2px solid white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                    transition: transform 0.15s ease;
                }

                .slider-input::-moz-range-thumb:hover {
                    transform: scale(1.1);
                }

                .slider-input::-moz-range-thumb:active {
                    transform: scale(0.95);
                }
            `}</style>
        </div>
    );
};
