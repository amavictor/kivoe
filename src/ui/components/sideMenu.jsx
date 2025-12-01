import { useNavigate, useLocation } from "react-router-dom";
import LightLogo from "../../assets/light-logo.png";
import { mainMenu } from "../utils";
import { Input } from "./input";

export const SideMenu = () => {
    const navigate = useNavigate();
    const location = useLocation();



    const handleStartAssistant = async () => {
        console.log("tap")
        if (window.electron && window.electron.launchAssistant) {
            await window.electron.launchAssistant();
        }
    };

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    return (
        <div className="side-bar">
            <div className="side-bar-content">
                <ul className="side-bar-list flex flex-col gap-5">
                    <div
                        className="flex w-full items-center gap-3 cursor-pointer"
                        onClick={handleStartAssistant}
                    >
                        <img
                            src={LightLogo}
                            alt="Kivoe logo"
                            className="h-7 w-7 object-contain"
                        />
                        <h4 className="font-bold">Kivoe</h4>
                    </div>
                    <Input placeholder={"Search..."} />
                    <div className="flex flex-col gap-2">
                        {mainMenu.map(item => (
                            <li
                                key={item.name}
                                className={`flex items-center gap-3 !cursor-pointer transition-all ease-in !rounded-lg !py-2 ${
                                    isActive(item.path)
                                        ? 'bg-[#8e8e9350]'
                                        : 'hover:bg-[#8e8e9329]'
                                }`}
                                onClick={() => navigate(item.path)}
                            >
                                <item.icon className="h-4 w-4 text-white" aria-hidden="true" />
                                <span>{item.name}</span>
                            </li>
                        ))}
                    </div>
                </ul>
            </div>
        </div>
    );
};

