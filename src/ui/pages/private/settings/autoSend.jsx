import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Check } from "lucide-react";
import { Switch } from "../../../components";
import { updateAutoSend, updateAutoSendProtection } from "../../../redux/reducers/settingsReducer";

export const AutoSend = () => {
    const { autoSend } = useSelector((state) => state.settings);
    const dispatch = useDispatch();

    const handleToggleAutoSend = (enabled) => {
        dispatch(updateAutoSend({ enabled }));
    };

    const handleToggleSendDelay = (enabled) => {
        dispatch(updateAutoSend({
            sendDelay: {
                ...autoSend.sendDelay,
                enabled
            }
        }));
    };

    const handleToggleShowCountdown = (showCountdown) => {
        dispatch(updateAutoSend({ showCountdown }));
    };

    const handleToggleVisualConfirmation = (visualConfirmation) => {
        dispatch(updateAutoSend({ visualConfirmation }));
    };

    const handleToggleProtection = (key, value) => {
        dispatch(updateAutoSendProtection({ [key]: value }));
    };

    return (
        <div className="w-full h-full flex items-center flex-col gap-2">
            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Auto Send
                    </h6>
                    <div className="w-full flex items-center justify-between">
                        <p className="text-xxs font-light">Automatically send messages after speech ends</p>
                        <Switch
                            checked={autoSend?.enabled ?? false}
                            onChange={handleToggleAutoSend}
                        />
                    </div>
                </div>
            </section>

            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Send Delay
                    </h6>
                    <div className="w-full flex items-center !mb-4 justify-between">
                        <p className="text-xxs font-light">Wait [{autoSend?.sendDelay?.seconds ?? 3}] seconds after speech ends</p>
                        <Switch
                            checked={autoSend?.sendDelay?.enabled ?? false}
                            onChange={handleToggleSendDelay}
                        />
                    </div>
                    <div className="w-full flex items-center !mb-4 justify-between">
                        <p className="text-xxs font-light">Show countdown timer</p>
                        <Switch
                            checked={autoSend?.showCountdown ?? false}
                            onChange={handleToggleShowCountdown}
                        />
                    </div>
                    <div className="w-full flex items-center justify-between">
                        <p className="text-xxs font-light">Visual confirmation before sending</p>
                        <Switch
                            checked={autoSend?.visualConfirmation ?? false}
                            onChange={handleToggleVisualConfirmation}
                        />
                    </div>
                </div>
            </section>

            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Protection Settings
                    </h6>
                    <div
                        className="w-full flex items-center !mb-4 justify-between cursor-pointer"
                        onClick={() => handleToggleProtection("preventProfanity", !autoSend?.protectionSettings?.preventProfanity)}
                    >
                        <p className="text-xxs font-light">Prevent accidental profanity</p>
                        <div className={`
                            w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
                            ${autoSend?.protectionSettings?.preventProfanity ? "bg-primary border-primary" : "border-border"}
                        `}>
                            {autoSend?.protectionSettings?.preventProfanity && (
                                <Check size={16} className="text-white" strokeWidth={3} />
                            )}
                        </div>
                    </div>
                    <div
                        className="w-full flex items-center !mb-4 justify-between cursor-pointer"
                        onClick={() => handleToggleProtection("requireConfirmationLongMessages", !autoSend?.protectionSettings?.requireConfirmationLongMessages)}
                    >
                        <p className="text-xxs font-light">Require confirmation for long messages</p>
                        <div className={`
                            w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
                            ${autoSend?.protectionSettings?.requireConfirmationLongMessages ? "bg-primary border-primary" : "border-border"}
                        `}>
                            {autoSend?.protectionSettings?.requireConfirmationLongMessages && (
                                <Check size={16} className="text-white" strokeWidth={3} />
                            )}
                        </div>
                    </div>
                    <div
                        className="w-full flex items-center justify-between cursor-pointer"
                        onClick={() => handleToggleProtection("pauseDuringNoise", !autoSend?.protectionSettings?.pauseDuringNoise)}
                    >
                        <p className="text-xxs font-light">Pause during background noise</p>
                        <div className={`
                            w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
                            ${autoSend?.protectionSettings?.pauseDuringNoise ? "bg-primary border-primary" : "border-border"}
                        `}>
                            {autoSend?.protectionSettings?.pauseDuringNoise && (
                                <Check size={16} className="text-white" strokeWidth={3} />
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default memo(AutoSend);
