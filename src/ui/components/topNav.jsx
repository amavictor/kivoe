import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { LiquidGlass } from "./liquidGlass";
import { mainRoutes } from "../routes/mainRouteData";

export const TopNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [history, setHistory] = useState({ stack: [location.pathname], currentIndex: 0 });
    const isNavigatingRef = useRef(false);

    const currentRoute = mainRoutes.find(route => route.path === location.pathname);
    const title = currentRoute?.title;
    const breadcrumb = currentRoute?.breadcrumb

    useEffect(() => {
        if (isNavigatingRef.current) {
            isNavigatingRef.current = false;
            return;
        }

        setHistory(prev => {
            const newStack = [...prev.stack.slice(0, prev.currentIndex + 1)];

            if (newStack[newStack.length - 1] !== location.pathname) {
                newStack.push(location.pathname);
                return {
                    stack: newStack,
                    currentIndex: newStack.length - 1
                };
            }

            return prev;
        });
    }, [location.pathname]);

    const canGoBack = history.currentIndex > 0;
    const canGoForward = history.currentIndex < history.stack.length - 1;

    const handleBack = () => {
        if (canGoBack) {
            isNavigatingRef.current = true;
            const newIndex = history.currentIndex - 1;
            setHistory(prev => ({ ...prev, currentIndex: newIndex }));
            navigate(history.stack[newIndex]);
        }
    };

    const handleForward = () => {
        if (canGoForward) {
            isNavigatingRef.current = true;
            const newIndex = history.currentIndex + 1;
            setHistory(prev => ({ ...prev, currentIndex: newIndex }));
            navigate(history.stack[newIndex]);
        }
    };

    const breadcrumbParts = breadcrumb?.split(' / ').map(part => part.trim());

    const handleBreadcrumbClick = (index) => {
        if (index < breadcrumbParts.length - 1) {
            const parentRoute = mainRoutes.find(route =>
                route.title === breadcrumbParts[index]
            );
            if (parentRoute) {
                navigate(parentRoute.path);
            }
        }
    };

    return (
        <div className="h-fit flex items-center justify-between gap-2 blurry !py-3 w-full !px-10">
            <div className="blurrer"/>
            <div className="flex items-center gap-2">
                <div className="flex w-fit pl-4 !items-center">
                    <LiquidGlass
                        borderRadius={28}
                        padding="0.4rem"
                        tintOpacity={0.07}
                        darkMode={true}
                        boxShadow="none"
                    >
                        <div className="flex items-center gap-1">
                            <div
                                className={`border-r-1 border-r-main-gray transition-opacity ${canGoBack ? 'hover:opacity-50 cursor-pointer' : 'opacity-30 cursor-not-allowed'
                                    }`}
                                onClick={handleBack}
                            >
                                <ChevronLeft size={24} />
                            </div>
                            <div
                                className={`transition-opacity ${canGoForward ? 'hover:opacity-50 cursor-pointer' : 'opacity-30 cursor-not-allowed'
                                    }`}
                                onClick={handleForward}
                            >
                                <ChevronRight size={24} />
                            </div>
                        </div>
                    </LiquidGlass>
                </div>

                <div>
                    <h6 className="text-sm font-bold">{title}</h6>
                    <p className="!text-xxs text-text flex items-center gap-1">
                        {breadcrumbParts?.map((part, index) => (
                            <React.Fragment key={index}>
                                <span
                                    className={`${index < breadcrumbParts.length - 1
                                            ? 'hover:underline cursor-pointer'
                                            : ''
                                        }`}
                                    onClick={() => handleBreadcrumbClick(index)}
                                >
                                    {part}
                                </span>
                                {index < breadcrumbParts.length - 1 && <span>/</span>}
                            </React.Fragment>
                        ))}
                    </p>
                </div>
            </div>

            <LiquidGlass
                borderRadius={28}
                padding="0.4rem"
                tintOpacity={0.07}
                darkMode={true}
                boxShadow="none"
            >
                <Search className="cursor-pointer hover:opacity-70 transition-opacity" />
            </LiquidGlass>
        </div>
    );
};