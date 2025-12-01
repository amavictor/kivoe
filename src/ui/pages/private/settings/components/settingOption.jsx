import { useNavigate } from "react-router-dom";
import { AltButton } from "../../../../components";


export const SettingOption = ({ title, description, buttonText, path }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (path) {
            navigate(path);
        }
    };

    return (
        <div className="w-full !mb-4 !py-3 !px-6 flex items-center justify-between border rounded-xl border-border">
            <div className="max-w-[65%]">
                <h4 className="font-bold">{title}</h4>
                <p className="!text-xxs text-text mt-3">{description}</p>
            </div>
            <div className="max-w-[35%]">
                <AltButton outline onClick={handleClick}>{buttonText}</AltButton>
            </div>
        </div>
    );
};