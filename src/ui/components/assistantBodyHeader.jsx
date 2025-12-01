import { ChevronLeft } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentView } from "../redux/reducers/assistantReducer";

export const AssistantBodyHeader = ({
    children
}) => {
    const dispatch = useDispatch();
    const { currentView } = useSelector((state) => state.assistant);

    const handleBack = () => {
        dispatch(setCurrentView("chat"));
    };

    return (
        <div className="w-full">
            {currentView !== "chat" ? (
                <div
                    className="flex items-center gap-2 assistant-item cursor-pointer hover:opacity-80 transition-opacity !mb-2"
                    onClick={handleBack}
                >
                    <ChevronLeft size={16} />
                    <p className="!text-xs font-medium">Back</p>
                </div>
            ) : (
                children
            )}
        </div>
    )
}
