import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export const Dropdown = ({
    options = [],
    value,
    onChange,
    placeholder = "Select...",
    className = "",
    disabled = false
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleSelect = (option) => {
        onChange(option.value);
        setIsOpen(false);
    };

    const selectedOption = options.find(opt => opt.value === value);
    const displayText = selectedOption ? selectedOption.label : placeholder;

    return (
        <div
            ref={dropdownRef}
            className={`relative ${className}`}
        >
            <div
                className={`flex items-center justify-between gap-2 bg-black/25  backdrop-blur-md !px-3 !py-1.5 rounded-lg cursor-pointer hover:bg-white/20 transition-colors shadow-lg pointer-events-auto ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => !disabled && setIsOpen(!isOpen)}
            >
                <p className="!text-xxs font-medium text-white whitespace-nowrap">{displayText}</p>
                <ChevronDown
                    size={14}
                    className={`text-white/70 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 !mt-1 bg-black/25  backdrop-blur-md rounded-lg shadow-lg overflow-hidden z-50 pointer-events-auto">
                    <div className="max-h-[200px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        {options.map((option, index) => (
                            <div
                                key={option.value || index}
                                className={`!px-3 !py-2 cursor-pointer hover:bg-white/20 transition-colors ${option.value === value ? 'bg-black/25 ' : ''
                                    }`}
                                onClick={() => handleSelect(option)}
                            >
                                <p className="!text-xxs font-medium text-white">{option.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
