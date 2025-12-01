import { Hand, Camera, Fingerprint } from "lucide-react";
import { useSelector } from "react-redux";

export const AssistantSubHeaderContent = () => {
    const {
        signingActive,
        cameraActive,
        handTrackingActive,
        currentView
    } = useSelector((state) => state.assistant);

    if (currentView !== "translate") return null;

    return (
        <div className="w-full flex justify-between items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            <div className={`flex items-center gap-2 !p-1 rounded-md !cursor-pointer ${signingActive ? "bg-green-400/20 border border-green-400" : "bg-red-400/20 border border-red-400"}`}>
                <Hand size={12} />
                <p className="!text-xxs">BSL recognition: {signingActive ? "Active" : "Inactive"}</p>
            </div>
            <div className={`flex items-center gap-2 !p-1 rounded-md !cursor-pointer ${cameraActive ? "bg-green-400/20 border border-green-400" : "bg-red-400/20 border border-red-400"}`}>
                <Camera size={12} />
                <p className="!text-xxs">Camera: {cameraActive ? "Active" : "Inactive"}</p>
            </div>
            <div className={`flex items-center gap-2 !p-1 rounded-md !cursor-pointer ${handTrackingActive ? "bg-green-400/20 border border-green-400" : "bg-red-400/20 border border-red-400"}`}>
                <Fingerprint size={12} />
                <p className="!text-xxs">Hand tracking: {handTrackingActive ? "Active" : "Inactive"}</p>
            </div>
        </div>
    );
};