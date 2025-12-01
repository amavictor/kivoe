import { AssistantBackground } from "./assistantBackground";
import { AudioLines, X } from "lucide-react"


export const AssistantHeader = ({ onDragStart, onToggleBody }) => {
    const handleMouseEnter = () => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(false);
        }
    };

    const handleMouseLeave = () => {
        if (window.electron?.setIgnoreMouseEvents) {
            window.electron.setIgnoreMouseEvents(true, { forward: true });
        }
    };

    const handleClose = () => {
        console.log('[AssistantHeader] Close button clicked');
        console.log('[AssistantHeader] window.electron:', window.electron);
        console.log('[AssistantHeader] closeAssistant available:', !!window.electron?.closeAssistant);

        if (window.electron?.closeAssistant) {
            console.log('[AssistantHeader] Calling closeAssistant');
            window.electron.closeAssistant()
                .then(result => console.log('[AssistantHeader] Close result:', result))
                .catch(err => console.error('[AssistantHeader] Close error:', err));
        } else {
            console.error('[AssistantHeader] closeAssistant not available');
        }
    };

    return (
        <div
            className="glass-effect w-auto flex items-center gap-2 pointer-events-auto cursor-grab active:cursor-grabbing"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={onDragStart}
        >

            <div

            >
                <AssistantBackground
                    className={"!p-2 !flex items-center !w-[100%] justify-between !gap-4"}
                >
                    <div className="flex items-center gap-2 assistant-item whitespace-nowrap">
                        <p className="!text-xxs">Listen</p>
                        <div>
                            <AudioLines size={16} color="white" />
                        </div>
                    </div>

                    <div
                        className="flex items-center gap-2 assistant-item whitespace-nowrap cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleBody?.();
                        }}
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        <p className="!text-xxs">Ask Kivoe</p>
                        {/* <div className="flex items-center gap-2 bg-main-gray !p-1 rounded">
                        <p className="!text-xxs font-bold">Ctrl + K</p>
                    </div> */}
                    </div>

                    {/* <div className="flex items-center gap-2 cursor-pointer assistant-item whitespace-nowrap">
                    <p className="!text-xxs font-light">Show/Hide</p>
                    <div className="flex items-center gap-2 bg-main-gray !p-1 rounded">
                        <p className="!text-xxs font-bold">Ctrl + /</p>
                    </div>
                </div> */}

                    <div className="flex items-center gap-2 assistant-item whitespace-nowrap">
                        <p className="!text-xxs">Translate</p>
                        {/* <div className="flex items-center gap-2 bg-main-gray !p-1 rounded">
                        <p className="!text-xxs font-bold">Ctrl + T</p>
                    </div> */}
                    </div>

                </AssistantBackground>

            </div>


            <div
                className="h-10 w-10 rounded-full bg-main-gray cursor-pointer flex items-center justify-center hover:bg-red-500/20 transition-colors"
                onClick={handleClose}
                onMouseDown={(e) => e.stopPropagation()}
            >
                <X size={20} className="text-white/70 hover:text-red-500" />
            </div>

        </div>

    );
};