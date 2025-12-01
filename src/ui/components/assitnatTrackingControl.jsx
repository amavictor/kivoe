import { useDispatch } from "react-redux";
import { Eye } from "lucide-react";
import { setShowFloatingTranslation } from "../redux/reducers/assistantReducer";

export const AssitnatTrackingControl = () => {
    const dispatch = useDispatch();

    const handleShowTranslation = () => {
        dispatch(setShowFloatingTranslation(true));
    };

    return (
        <div className="w-full flex flex-col gap-4 !p-4 bg-white/5 rounded-lg">
            <div className="flex flex-col gap-2">
                <p className="!text-xxs !text-white/50">Kivoe can see you...</p>
                <p className="!text-sm text-white">Start signing to begin real-time translation</p>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div
                className="w-full flex items-center justify-center gap-2 !p-3 bg-primary rounded-lg cursor-pointer hover:bg-button-hover transition-colors"
                onClick={handleShowTranslation}
            >
                <Eye size={16} className="text-white" />
                <p className="!text-xs font-medium text-white">Click to view realtime translation</p>
            </div>
        </div>
    );
};