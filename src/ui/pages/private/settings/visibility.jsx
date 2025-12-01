import { useDispatch, useSelector } from "react-redux";
import { RadioButton, Checkbox, Slider } from "../../../components";
import { updateVisibility, updateVisibilityAutoAdjust } from "../../../redux/reducers/settingsReducer";
import { CircleDashed, Circle } from "lucide-react";

const Visibility = () => {
    const dispatch = useDispatch();
    const visibility = useSelector((state) => state.settings.visibility);

    const handleTransitionSpeedChange = (speed) => {
        dispatch(updateVisibility({ transitionSpeed: speed }));
    };

    const handleAutoAdjustChange = (setting, value) => {
        dispatch(updateVisibilityAutoAdjust({ [setting]: value }));
    };

    const handleOpacityChange = (value) => {
        dispatch(updateVisibility({ opacity: value }));
    };

    return (
        <div className="w-full h-full flex flex-col gap-4 !pb-10">
            <div className="w-full bg-main-gray rounded-xl !p-4 !mb-4">
                <h6 className="text-sm font-bold !mb-4">Opacity</h6>
                <div className="flex items-center gap-4">
                    <CircleDashed size={20} className="text-native-gray flex-shrink-0" />
                    <Slider
                        value={visibility?.opacity}
                        onChange={handleOpacityChange}
                        min={0}
                        max={100}
                        className="flex-1"
                    />
                    <Circle size={20} className="text-native-gray flex-shrink-0" />
                    <span className="text-xs font-bold w-12 text-right">{visibility?.opacity}%</span>
                </div>
            </div>

            <div className="w-full bg-main-gray rounded-xl !p-4 !mb-4">
                <h6 className="text-sm font-bold !mb-4">Transition Speed</h6>
                <div className="w-full flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <RadioButton
                            checked={visibility?.transitionSpeed === "instant"}
                            onChange={() => handleTransitionSpeedChange("instant")}
                        />
                        <span className="text-xs">Instant change</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <RadioButton
                            checked={visibility?.transitionSpeed === "smooth"}
                            onChange={() => handleTransitionSpeedChange("smooth")}
                        />
                        <span className="text-xs">Smooth transition (0.3s)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <RadioButton
                            checked={visibility?.transitionSpeed === "slow"}
                            onChange={() => handleTransitionSpeedChange("slow")}
                        />
                        <span className="text-xs">Slow fade (1s)</span>
                    </div>
                </div>
            </div>

            <div className="w-full bg-main-gray rounded-xl !p-4 !mb-4">
                <h6 className="text-sm font-bold !mb-4">Auto-Adjust Settings</h6>
                <div className="w-full flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <span className="text-xs">Decrease opacity on inactivity</span>
                        <Checkbox
                            checked={visibility?.autoAdjust?.decreaseOnInactivity}
                            onChange={(value) => handleAutoAdjustChange("decreaseOnInactivity", value)}
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-xs">Full opacity on hover</span>
                        <Checkbox
                            checked={visibility?.autoAdjust?.fullOpacityOnHover}
                            onChange={(value) => handleAutoAdjustChange("fullOpacityOnHover", value)}
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-xs">Adapt to background</span>
                        <Checkbox
                            checked={visibility?.autoAdjust?.adaptToBackground}
                            onChange={(value) => handleAutoAdjustChange("adaptToBackground", value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Visibility;
