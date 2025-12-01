import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Switch, RadioButton } from "../../../components";
import { updateAutoLaunch } from "../../../redux/reducers/settingsReducer";

const AutoLauched = () => {
    const { autoLaunch } = useSelector((state) => state.settings);
    const dispatch = useDispatch();

    const handleToggleAutoLaunch = (enabled) => {
        dispatch(updateAutoLaunch({ enabled }));
    };

    const handleLaunchModeChange = (launchMode) => {
        dispatch(updateAutoLaunch({ launchMode }));
    };

    const handleStartupDelayChange = (startupDelay) => {
        dispatch(updateAutoLaunch({ startupDelay }));
    };

    const startupDelayOptions = [
        { value: "15", label: "15 seconds" },
        { value: "30", label: "30 seconds" },
        { value: "60", label: "1 minute" },
        { value: "120", label: "2 minutes" },
    ];

    return (
        <div className="w-full h-full flex items-center flex-col gap-2">
            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Auto-Launch on Startup
                    </h6>
                    <div className="w-full flex items-center justify-between">
                        <p>Start Kivoe automatically when your computer boots up</p>
                        <Switch
                            checked={autoLaunch?.enabled ?? false}
                            onChange={handleToggleAutoLaunch}
                        />
                    </div>
                </div>
            </section>

            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Launch Mode
                    </h6>
                    <div className="w-full flex items-center gap-2 !mb-3 cursor-pointer" onClick={() => handleLaunchModeChange("full")}>
                        <RadioButton
                            checked={autoLaunch?.launchMode === "full"}
                            onChange={() => handleLaunchModeChange("full")}
                            value="full"
                        />
                        <p>Full Interface (visible on startup)</p>
                    </div>
                    <div className="w-full flex items-center gap-2 !mb-3 cursor-pointer" onClick={() => handleLaunchModeChange("background")}>
                        <RadioButton
                            checked={autoLaunch?.launchMode === "background"}
                            onChange={() => handleLaunchModeChange("background")}
                            value="background"
                        />
                        <p>Background Mode (hidden until needed)</p>
                    </div>
                    <div className="w-full flex items-center gap-2 cursor-pointer" onClick={() => handleLaunchModeChange("minimized")}>
                        <RadioButton
                            checked={autoLaunch?.launchMode === "minimized"}
                            onChange={() => handleLaunchModeChange("minimized")}
                            value="minimized"
                        />
                        <p>Minimised (system tray only)</p>
                    </div>
                </div>
            </section>

            <section className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4">
                <div className="w-full">
                    <h6 className="text-sm font-bold !mb-4">
                        Start-up Delay
                    </h6>
                    {startupDelayOptions.map((option, index) => (
                        <div
                            key={option.value}
                            className={`
                                w-full flex items-center justify-between !p-4 rounded-xl cursor-pointer
                                transition-colors duration-200
                                ${autoLaunch?.startupDelay === option.value ? "bg-primary" : "bg-border hover:bg-border/80"}
                                ${index < startupDelayOptions.length - 1 ? "!mb-3" : ""}
                            `}
                            onClick={() => handleStartupDelayChange(option.value)}
                        >
                            <p className={"text-white"}>
                                {option.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default memo(AutoLauched);
