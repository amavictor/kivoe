import React from "react";

export const GlassEffect = ({
    children,
    borderRadius = 20,
    className = "",
    blur = 10,
    opacity = 0.15,
    brightness = 1.2,
    saturation = 1.2,
    variant = "default" // "default" | "sidebar" | "light" | "dark"
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case "sidebar":
                return {
                    backgroundColor: `rgba(255, 255, 255, ${opacity * 0.6})`,
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                };
            case "light":
                return {
                    backgroundColor: `rgba(255, 255, 255, ${opacity})`,
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                };
            case "dark":
                return {
                    backgroundColor: `rgba(0, 0, 0, ${opacity})`,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                };
            default:
                return {
                    backgroundColor: `rgba(255, 255, 255, ${opacity})`,
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                };
        }
    };

    const variantStyles = getVariantStyles();

    return (
        <div
            style={{
                borderRadius: `${borderRadius}px`,
                backdropFilter: `blur(${blur}px) brightness(${brightness}) saturate(${saturation})`,
                WebkitBackdropFilter: `blur(${blur}px) brightness(${brightness}) saturate(${saturation})`,
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
                ...variantStyles,
            }}
            className={className}
        >
            {children}
        </div>
    );
};
