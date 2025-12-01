import { memo } from "react";
import { Switch } from "../../../../components";

export const VideoAccessibility = memo(({ settings, onToggle }) => {
    return (
        <div className="w-full bg-main-gray rounded-xl !p-4 !mb-4">
            <h6 className="text-sm font-bold !mb-4">Accessibility</h6>

            <div className="space-y-4">
                <div className="flex items-center justify-between !mb-4">
                    <span className="text-xs">High Contrast</span>
                    <Switch
                        checked={settings?.highContrast ?? false}
                        onChange={(checked) => onToggle("highContrast", checked)}
                    />
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs ">Large Text</span>
                    <Switch
                        checked={settings?.largeText ?? false}
                        onChange={(checked) => onToggle("largeText", checked)}
                    />
                </div>
            </div>
        </div>
    );
});

VideoAccessibility.displayName = "VideoAccessibility";
