import { memo, useMemo } from "react"
import { Input } from "../../../components";
import { useDispatch, useSelector } from 'react-redux';
import { updateShortcut } from "../../../redux/reducers/settingsReducer";


const Settings = () => {

    const { shortcuts } = useSelector((state) => state.settings);
    const dispatch = useDispatch();

    const sections = useMemo(() => [
        {
            title: "Core Navigation",
            category: "coreNavigation",
            items: [
                { label: "Activate Kivoe (Open AI chat)", key: "activateKivoe" },
                { label: "Show/Hide interface", key: "showHide" },
                { label: "Start Over (Reset session)", key: "startOver" },
                { label: "Toggle Translate", key: "toggleTranslate" },
                { label: "Open Kebab Menu", key: "openKebabMenu" },
            ],
        },
        {
            title: "Quick Actions",
            category: "quickActions",
            items: [
                { label: "Cancel current action", key: "cancelCurrentAction" },
                { label: "Confirm/Send", key: "sendAction" },
                { label: "Enable auto-send", key: "enableAutoSend" },
                { label: "Increase opacity", key: "increaseOpacity" },
                { label: "Decrease opacity", key: "decreaseOpacity" },
            ],
        },
        {
            title: "Accessibility",
            category: "accessibility",
            items: [
                { label: "Navigate interface elements", key: "navigateInterfaceElements" },
                { label: "Navigate backwards", key: "backwards" },
                { label: "Increase text size", key: "increaseTextSize" },
                { label: "Decrease text size", key: "decreaseTextSize" },
            ],
        },
    ], []);

    const handleShortcutChange = (category, key, value) => {
        dispatch(updateShortcut({ category, key, value }));
    };

    return (
        <div>
            {sections.map((section) => (
                <section
                    key={section.title}
                    className="bg-main-gray w-full !mt-6 h-fit rounded-xl flex flex-col gap-2 items-center !p-4"
                >
                    <div className="w-full">
                        <h6 className="text-sm font-bold !mb-4">
                            {section.title}
                        </h6>
                        {section.items.map((item) => (
                            <div
                                key={item.key}
                                className="flex items-center justify-between w-full !mb-4"
                            >
                                <p>{item.label}</p>
                                <div className="w-40">
                                    <Input
                                        defaultValue={
                                            shortcuts?.[section.category]?.[
                                                item.key
                                            ] ?? ""
                                        }
                                        shortcutMode
                                        onValueChange={(value) =>
                                            handleShortcutChange(
                                                section.category,
                                                item.key,
                                                value
                                            )
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}


export default memo(Settings)
