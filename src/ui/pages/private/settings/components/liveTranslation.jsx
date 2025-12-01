import { memo } from "react";
import { MessageSquareMore } from "lucide-react";
import { Button } from "../../../../components";


export const LiveTranslation = memo(({ translationText = "", onClear }) => {
    const hasTranslation = translationText && translationText.trim().length > 0;

    return (
        <div className="w-full h-full bg-main-gray rounded-xl 
        !p-4">
            <div className="flex items-center gap-2 !mb-4">
                <MessageSquareMore size={16} className="text-text" />
                <h6 className="text-sm font-bold">Live Translation</h6>
            </div>

            <div className="w-full min-h-[80px] bg-border rounded-lg p-3 !mb-4">
                {hasTranslation ? (
                    <p className="text-sm text-white">{translationText}</p>
                ) : (
                    <p className="text-sm text-text/50 italic">Translation will appear here</p>
                )}
            </div>

            <Button
                onClick={onClear}
                disabled={!hasTranslation}
                className="w-full"
            >
                Clear Translation
            </Button>
        </div>
    );
});

LiveTranslation.displayName = "LiveTranslation";
