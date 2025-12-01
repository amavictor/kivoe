import { SideMenu, TopNav } from "../components";

export const MainLayout = ({ children }) => {
    return (
        <div className="flex relative h-screen w-screen overflow-hidden">
            <div className="no-drag">
                <SideMenu />
            </div>
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <TopNav/>
                <main className="flex-1 overflow-auto relative !px-10 !pb-10 !pt-4">
                    {children}
                </main>
            </div>
        </div>
    );
};
