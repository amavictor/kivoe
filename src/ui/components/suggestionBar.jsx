import { useCallback } from 'react';

/**
 * SuggestionBar Component
 * Displays AI-generated suggested actions after a response
 */
export const SuggestionBar = ({ suggestions = [], onSuggestionClick, disabled = false }) => {
    const handleClick = useCallback((suggestion) => {
        if (!disabled && onSuggestionClick) {
            onSuggestionClick(suggestion);
        }
    }, [disabled, onSuggestionClick]);

    if (!suggestions || suggestions.length === 0) {
        return null;
    }

    return (
        <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent !mb-3">
            <div className="flex gap-2 !pb-2">
                {suggestions.map((suggestion) => (
                    <button
                        key={suggestion.id}
                        onClick={() => handleClick(suggestion)}
                        disabled={disabled}
                        className="flex-shrink-0 !px-3 !py-1.5 rounded-full bg-black/25 backdrop-blur-md border border-white/10 text-white/80 text-xxs font-medium hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                        title={suggestion.label}
                    >
                        {suggestion.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
