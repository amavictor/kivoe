import { memo } from "react";

export const Switch = memo(({ checked = false, onChange, disabled = false }) => {
    const handleToggle = () => {
        if (!disabled && onChange) {
            onChange(!checked);
        }
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            disabled={disabled}
            onClick={handleToggle}
            className={`
                relative inline-flex h-6 w-11 items-center rounded-full
                transition-colors duration-200 ease-in-out
                ${checked ? "bg-primary" : "bg-border"}
                ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
        >
            <span
                className={`
                    inline-block h-4 w-4 transform rounded-full
                    bg-white transition-transform duration-200 ease-in-out
                    ${checked ? "translate-x-6" : "translate-x-1"}
                `}
            />
        </button>
    );
});

Switch.displayName = "Switch";
