
import { useCallback, useEffect, useMemo, useState } from "react";
import { useController, useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import SearchIcon from "../../assets/search-icon.png";
import {
    addKeyToSequence,
    formatShortcut,
} from "../utils/formatShortcut";

export const Input = ({
    name = "input",
    control,
    rules,
    placeholder,
    defaultValue = "",
    type = "text",
    search = false,
    icon,
    disabled = false,
    shortcutMode = false,
    multiline = false,
    maxHeight = 200,
    onValueChange,
    ...inputProps
}) => {
    const internalForm = useForm({
        defaultValues: { [name]: defaultValue ?? "" },
        mode: "onChange",
    });

    const resolvedControl = control ?? internalForm.control;

    const {
        field: { value, onChange, onBlur, ref },
    } = useController({
        name,
        control: resolvedControl,
        rules,
        defaultValue,
    });

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [shortcutSequence, setShortcutSequence] = useState([]);

    // Auto-resize textarea
    useEffect(() => {
        if (multiline && ref.current) {
            const textarea = ref.current;
            textarea.style.height = 'auto';
            const newHeight = Math.min(textarea.scrollHeight, maxHeight);
            textarea.style.height = `${newHeight}px`;
        }
    }, [value, multiline, ref, maxHeight]);

    const inputType =
        type === "password" ? (isPasswordVisible ? "text" : "password") : type;

    const leadingIcon = useMemo(() => {
        if (icon) {
            return icon;
        }
        if (search) {
            return <img src={SearchIcon} alt="Search" className="w-4 h-4" />;
        }
        return null;
    }, [icon, search]);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible((prev) => !prev);
    };

    useEffect(() => {
        if (!shortcutMode) return;
        if (defaultValue === undefined) return;
        onChange(defaultValue ?? "");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultValue, shortcutMode]);

    const updateShortcutValue = useCallback(
        (sequence) => {
            const formatted = formatShortcut(sequence);
            onChange(formatted);
            if (onValueChange) {
                onValueChange(formatted);
            }
        },
        [onChange, onValueChange]
    );

    const handleFocus = (e) => {
        if (shortcutMode) {
            setIsFocused(true);
            setShortcutSequence([]);
        }
        inputProps.onFocus?.(e);
    };

    const handleBlur = (e) => {
        if (shortcutMode) {
            setIsFocused(false);
            setShortcutSequence([]);
        }
        onBlur(e);
        inputProps.onBlur?.(e);
    };

    const handleChange = (e) => {
        onChange(e);
        if (onValueChange) {
            onValueChange(e.target.value);
        }
    };

    const handleKeyDown = (e) => {
        if (!shortcutMode) {
            inputProps.onKeyDown?.(e);
            return;
        }
        e.preventDefault();
        e.stopPropagation();

        const key = e.key === " " ? " " : e.key;

        setShortcutSequence((current) => {
            const next = addKeyToSequence(current, key);
            updateShortcutValue(next);
            return next;
        });

        inputProps.onKeyDown?.(e);
    };

    const handleKeyUp = (e) => {
        if (!shortcutMode) {
            inputProps.onKeyUp?.(e);
            return;
        }
        e.preventDefault();
        e.stopPropagation();

        // Don't remove keys from sequence while focused - let them persist
        // Only clear on blur (handled in handleBlur)

        inputProps.onKeyUp?.(e);
    };

    const containerClasses = shortcutMode && !isFocused
    ? "flex !w-full items-center gap-3 border-1 border-border rounded-lg !p-2 !bg-border"
        : "flex !w-full items-center gap-3 border-1 border-border rounded-lg !p-2";

    return (
        <div className={containerClasses}>
            {leadingIcon && (
                <span className="mr-2 flex items-center justify-center">
                    {typeof leadingIcon === "string" ? (
                        <img
                            src={leadingIcon}
                            alt="icon"
                            className="w-4 h-4"
                        />
                    ) : (
                        leadingIcon
                    )}
                </span>
            )}
            {multiline ? (
                <textarea
                    ref={ref}
                    placeholder={shortcutMode && !isFocused ? "" : placeholder}
                    className="bg-transparent border-none outline-none text-white text-sm !w-full resize-none min-h-[24px] overflow-y-auto transition-all duration-200 whitespace-pre-wrap"
                    style={{ maxHeight: `${maxHeight}px` }}
                    value={value ?? ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onFocus={handleFocus}
                    onKeyDown={handleKeyDown}
                    onKeyUp={handleKeyUp}
                    disabled={disabled}
                    readOnly={shortcutMode}
                    rows={1}
                    {...inputProps}
                />
            ) : (
                <input
                    ref={ref}
                    type={inputType}
                    placeholder={shortcutMode && !isFocused ? "" : placeholder}
                    className="bg-transparent border-none outline-none text-white text-sm !w-full"
                    value={value ?? ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onFocus={handleFocus}
                    onKeyDown={handleKeyDown}
                    onKeyUp={handleKeyUp}
                    disabled={disabled}
                    readOnly={shortcutMode}
                    {...inputProps}
                />
            )}
            {type === "password" && (
                <div
                    onClick={togglePasswordVisibility}
                    className="ml-2 flex items-center text-white/70 hover:text-white transition-colors"
                    tabIndex={-1}
                >
                    {isPasswordVisible ? (
                        <EyeOff size={16} aria-label="Hide password" />
                    ) : (
                        <Eye size={16} aria-label="Show password" />
                    )}
                </div>
            )}
        </div>
    );
};
