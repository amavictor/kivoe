import { Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ActivityCard = ({ id, title, timestamp, onDelete }) => {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/activity/${id || 'details'}`);
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        if (onDelete) {
            onDelete(id);
        }
    };

    return (
        <div
            className="w-full border border-border rounded-xl hover:bg-main-gray/70 cursor-pointer !p-4 !mb-4 transition-colors"
            onClick={handleCardClick}
        >
            <div className="flex items-center justify-between">
                <h6 className="!text-sm font-bold">{title || "Client Presentation Review with Sarah on Zoom"}</h6>
                <Trash
                    size={16}
                    className="hover:text-red-500 transition-colors cursor-pointer"
                    onClick={handleDelete}
                />
            </div>

            <p className="text-text !mt-1 !text-xxs">{timestamp || "5 mins ago"}</p>
        </div>
    );
};