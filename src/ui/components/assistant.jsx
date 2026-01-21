import { useState, useCallback, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { AssistantBody } from "./assistantBody";
import { AssistantHeader } from "./assistantHeader";
import { FloatingTranslation } from "./floatingTranslation";
import { useDraggable } from "../hooks/useDraggable";

export const Assistant = () => {
    const { position, isDragging, handleDragStart } = useDraggable({
        x: window.innerWidth - 700,
        y: 80
    });

    const [isBodyVisible, setIsBodyVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isInactive, setIsInactive] = useState(false);
    const inactivityTimerRef = useRef(null);

    const visibility = useSelector((state) => state.settings.visibility);

    const handleToggleBody = useCallback(() => {
        setIsBodyVisible(prev => !prev);
    }, []);

    const resetInactivityTimer = useCallback(() => {
        setIsInactive(false);

        if (inactivityTimerRef.current) {
            clearTimeout(inactivityTimerRef.current);
        }

        if (visibility?.autoAdjust?.decreaseOnInactivity) {
            inactivityTimerRef.current = setTimeout(() => {
                setIsInactive(true);
            }, 5000);
        }
    }, [visibility?.autoAdjust?.decreaseOnInactivity]);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
        resetInactivityTimer();
    }, [resetInactivityTimer]);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        resetInactivityTimer();
    }, [resetInactivityTimer]);

    const getCurrentOpacity = useCallback(() => {
        const baseOpacity = visibility?.opacity ?? 100;

        if (visibility?.autoAdjust?.fullOpacityOnHover && isHovered) {
            return 100;
        }

        if (visibility?.autoAdjust?.decreaseOnInactivity && isInactive) {
            return Math.max(20, baseOpacity * 0.3);
        }

        return baseOpacity;
    }, [visibility?.opacity, visibility?.autoAdjust?.fullOpacityOnHover, visibility?.autoAdjust?.decreaseOnInactivity, isHovered, isInactive]);

    const getTransitionDuration = useCallback(() => {
        switch (visibility?.transitionSpeed) {
            case 'instant':
                return '0s';
            case 'smooth':
                return '0.3s';
            case 'slow':
                return '1s';
            default:
                return '0.3s';
        }
    }, [visibility?.transitionSpeed]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setIsBodyVisible(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        resetInactivityTimer();
        return () => {
            if (inactivityTimerRef.current) {
                clearTimeout(inactivityTimerRef.current);
            }
        };
    }, [resetInactivityTimer]);

    const currentOpacity = getCurrentOpacity();
    const transitionDuration = getTransitionDuration();

    return (
        <>
            <div
                className="pointer-events-none flex flex-col gap-2 items-center min-w-100 !w-[650px] h-auto absolute"
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    cursor: 'default',
                    opacity: currentOpacity / 100,
                    transition: `opacity ${transitionDuration}`
                }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <AssistantHeader
                    onDragStart={handleDragStart}
                    onToggleBody={handleToggleBody}
                    isBodyVisible={isBodyVisible}
                />
                {isBodyVisible && (
                    <div className="assistant-body-enter">
                        <AssistantBody/>
                    </div>
                )}
            </div>
            <FloatingTranslation />
        </>
    );
}
