export const AssistantBackground = ({ children, className }) => {
    return (
        <div
            className={`assistant-background !px-6  ${className}`}
        >
            {children}
        </div>
    );
};
