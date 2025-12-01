import { useCallback, useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { X } from "lucide-react";
import { useDraggable } from "../hooks/useDraggable";
import { setShowFloatingTranslation } from "../redux/reducers/assistantReducer";

export const FloatingTranslation = () => {
    const dispatch = useDispatch();
    const { translationText, accuracy, showFloatingTranslation } = useSelector((state) => state.assistant);

    const { position, isDragging, handleDragStart } = useDraggable({
        x: window.innerWidth / 2 - 350,
        y: window.innerHeight / 2 - 250
    });

    const [size, setSize] = useState({ width: 700, height: 500 });
    const [isResizing, setIsResizing] = useState(false);
    const [resizeEdge, setResizeEdge] = useState(null);
    const containerRef = useRef(null);
    const resizeStartPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

    const handleMouseEnter = useCallback(() => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(false);
        }
    }, []);

    const handleMouseLeave = useCallback(() => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(true, { forward: true });
        }
    }, []);

    const handleClose = useCallback(() => {
        dispatch(setShowFloatingTranslation(false));
    }, [dispatch]);

    const handleResizeStart = useCallback((e, edge) => {
        e.preventDefault();
        e.stopPropagation();
        setIsResizing(true);
        setResizeEdge(edge);
        resizeStartPos.current = {
            x: e.clientX,
            y: e.clientY,
            width: size.width,
            height: size.height
        };
    }, [size]);

    useEffect(() => {
        if (!isResizing) return;

        const handleMouseMove = (e) => {
            const deltaX = e.clientX - resizeStartPos.current.x;
            const deltaY = e.clientY - resizeStartPos.current.y;

            setSize(prev => {
                let newWidth = prev.width;
                let newHeight = prev.height;

                if (resizeEdge?.includes('right')) {
                    newWidth = Math.max(400, resizeStartPos.current.width + deltaX);
                }
                if (resizeEdge?.includes('left')) {
                    newWidth = Math.max(400, resizeStartPos.current.width - deltaX);
                }
                if (resizeEdge?.includes('bottom')) {
                    newHeight = Math.max(300, resizeStartPos.current.height + deltaY);
                }
                if (resizeEdge?.includes('top')) {
                    newHeight = Math.max(300, resizeStartPos.current.height - deltaY);
                }

                return { width: newWidth, height: newHeight };
            });
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            setResizeEdge(null);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, resizeEdge]);

    if (!showFloatingTranslation) return null;

    return (
        <div
            ref={containerRef}
            className="fixed pointer-events-auto z-50"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${size.width}px`,
                height: `${size.height}px`,
                cursor: isDragging ? 'grabbing' : 'default'
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="w-full h-full assistant-body rounded-2xl flex flex-col overflow-hidden">
                <div
                    className="w-full flex items-center justify-between !p-4 border-b border-white/10 cursor-grab active:cursor-grabbing"
                    onMouseDown={handleDragStart}
                >
                    <div className="flex items-center gap-2">
                        <p className="!text-xs font-medium text-white">Real-time Translation</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="!px-2 !py-1 bg-white/10 rounded">
                            <p className="!text-xxs font-medium text-white/70">Accuracy: <span className="font-bold text-white">{accuracy}%</span></p>
                        </div>
                        <div
                            className="cursor-pointer hover:bg-white/20 rounded p-1 transition-colors"
                            onClick={handleClose}
                            onMouseDown={(e) => e.stopPropagation()}
                        >
                            <X size={16} className="text-white/70" />
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto !p-8 flex items-center justify-center">
                    <p className="text-white text-4xl font-bold leading-relaxed break-words text-center">
                        {translationText || "Start signing to see translation..."}
                    </p>
                </div>

                <div
                    className="absolute bottom-0 right-0 w-6 h-6 cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'bottom-right')}
                />
                <div
                    className="absolute bottom-0 left-0 w-6 h-6 cursor-nesw-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'bottom-left')}
                />
                <div
                    className="absolute top-0 right-0 w-6 h-6 cursor-nesw-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'top-right')}
                />
                <div
                    className="absolute top-0 left-0 w-6 h-6 cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity"
                    onMouseDown={(e) => handleResizeStart(e, 'top-left')}
                />
            </div>
        </div>
    );
};
