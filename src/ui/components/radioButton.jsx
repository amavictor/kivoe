import { memo } from "react";

export const RadioButton = memo(({ checked = false, onChange, disabled = false, name, value }) => {
    const handleChange = () => {
        if (!disabled && onChange) {
            onChange(value);
        }
    };

    return (
        <button
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={disabled}
            onClick={handleChange}
            className={`
                relative inline-flex h-5 w-5 items-center justify-center
                !rounded-full border-2 transition-all duration-200 ease-in-out
                ${checked ? "border-primary" : "border-border"}
                ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
        >
            {checked && (
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />
            )}
        </button>
    );
});

RadioButton.displayName = "RadioButton";
