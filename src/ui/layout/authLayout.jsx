import { SideMenu } from "../components";
import Purple from "../../assets/purple.png"


export const AuthLayout = ({ children }) => {
    return (
        <div className="flex relative h-screen w-screen overflow-hidden">
            <div className="no-drag">
                <SideMenu />
            </div>
            <main className="flex-1 overflow-auto relative">
                {children}
                <img
                    src={Purple}
                    alt="purple"
                    className="absolute bottom-0 right-[-70px] z-[-1] !w-screen !h-screen opacity-40 origin-center object-cover rotate-90"
                />
            </main>
        </div>
    );
};
