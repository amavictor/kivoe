import React, { useId } from "react";

export const LiquidGlass = ({
    children,
    className = "",
    borderRadius = 20,
    padding = "0.4rem",
    tintOpacity = 0.35,
    tintColor = "255, 255, 255", // RGB format: "255, 255, 255" for white
    blurAmount = "10px",
    displacementScale = 50,
    darkMode = false,
    enableEdgeRefraction = true,
    boxShadow = "0 6px 6px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 0, 0, 0.08)",
    innerShadow = "inset 1px 1px 1px 0 rgba(255, 255, 255, 0.15), inset 0px 0px 1px 1px rgba(255, 255, 255, 0.17)",
}) => {
    const filterId = useId();

    // Adjust tint for dark mode
    const effectiveTintColor = darkMode
        ? "0, 0, 0" // Black tint for dark mode
        : tintColor;

    const effectiveTintOpacity = darkMode
        ? tintOpacity * 1.8 // Darker in dark mode
        : tintOpacity;

    return (
        <>
            {/* SVG Filter Definition */}
            <svg style={{ position: "absolute", width: 0, height: 0 }}>
                <defs>
                    <filter
                        id={filterId}
                        x="-50%"
                        y="-50%"
                        width="200%"
                        height="200%"
                        filterUnits="objectBoundingBox"
                    >
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.015 0.015"
                            numOctaves="2"
                            seed="5"
                            result="turbulence"
                        />

                        <feComponentTransfer in="turbulence" result="mapped">
                            <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
                            <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
                            <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
                        </feComponentTransfer>

                        <feGaussianBlur in="turbulence" stdDeviation="4" result="softMap" />

                        <feSpecularLighting
                            in="softMap"
                            surfaceScale="3"
                            specularConstant="0.8"
                            specularExponent="80"
                            lighting-color="white"
                            result="specLight"
                        >
                            <fePointLight x="-150" y="-150" z="250" />
                        </feSpecularLighting>

                        <feComposite
                            in="specLight"
                            in2="SourceAlpha"
                            operator="in"
                            result="specLight"
                        />

                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="softMap"
                            scale={displacementScale}
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="displaced"
                        />

                        <feMerge>
                            <feMergeNode in="displaced" />
                            <feMergeNode in="specLight" />
                        </feMerge>
                    </filter>
                </defs>
            </svg>

            <div
                className={`liquid-glass-wrapper ${className}`}
                style={{
                    position: "relative",
                    display: "flex",
                    fontWeight: 600,
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: boxShadow,
                    borderRadius: `${borderRadius}px`,
                    padding: padding,
                }}
            >
            {/* Glass Effect Layer with Edge Refraction */}
            <div
                className="liquid-glass-effect"
                style={{
                    position: "absolute",
                    zIndex: 0,
                    inset: 0,
                    backdropFilter: enableEdgeRefraction
                        ? `blur(${blurAmount}) contrast(1.15) saturate(1.3) brightness(1.05)`
                        : `blur(${blurAmount})`,
                    WebkitBackdropFilter: enableEdgeRefraction
                        ? `blur(${blurAmount}) contrast(1.15) saturate(1.3) brightness(1.05)`
                        : `blur(${blurAmount})`,
                    overflow: "hidden",
                    isolation: "isolate",
                    borderRadius: `${borderRadius}px`,
                }}
            >
                {/* Liquid glass distortion texture overlay */}
                {enableEdgeRefraction && (
                    <>
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                filter: `url(#${filterId})`,
                                opacity: 0.25,
                                mixBlendMode: "soft-light",
                                pointerEvents: "none",
                                background: `
                                    radial-gradient(ellipse at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 40%),
                                    radial-gradient(ellipse at 80% 70%, rgba(255,255,255,0.2) 0%, transparent 40%),
                                    radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)
                                `,
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                opacity: 0.1,
                                mixBlendMode: "overlay",
                                pointerEvents: "none",
                                background: `
                                    repeating-linear-gradient(
                                        45deg,
                                        transparent,
                                        transparent 10px,
                                        rgba(255,255,255,0.03) 10px,
                                        rgba(255,255,255,0.03) 20px
                                    )
                                `,
                            }}
                        />
                    </>
                )}
            </div>

            {/* Edge Refraction Overlay - Creates the liquid glass edge effect */}
            {enableEdgeRefraction && (
                <>
                    <div
                        className="liquid-glass-edge-top"
                        style={{
                            position: "absolute",
                            zIndex: 1,
                            top: 0,
                            left: 0,
                            right: 0,
                            height: "2px",
                            background: `linear-gradient(to bottom,
                                rgba(255, 255, 255, 0.1),
                                rgba(255, 255, 255, 0))`,
                            borderTopLeftRadius: `${borderRadius}px`,
                            borderTopRightRadius: `${borderRadius}px`,
                            mixBlendMode: "overlay",
                        }}
                    />
                    <div
                        className="liquid-glass-edge-bottom"
                        style={{
                            position: "absolute",
                            zIndex: 1,
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "3px",
                            background: `linear-gradient(to top,
                                rgba(0, 0, 0, 0.3),
                                rgba(0, 0, 0, 0))`,
                            borderBottomLeftRadius: `${borderRadius}px`,
                            borderBottomRightRadius: `${borderRadius}px`,
                            mixBlendMode: "multiply",
                        }}
                    />
                    <div
                        className="liquid-glass-edge-left"
                        style={{
                            position: "absolute",
                            zIndex: 1,
                            top: 0,
                            bottom: 0,
                            left: 0,
                            width: "2px",
                            background: `linear-gradient(to right,
                                rgba(255, 255, 255, 0.1),
                                rgba(255, 255, 255, 0))`,
                            borderTopLeftRadius: `${borderRadius}px`,
                            borderBottomLeftRadius: `${borderRadius}px`,
                            mixBlendMode: "overlay",
                        }}
                    />
                    <div
                        className="liquid-glass-edge-right"
                        style={{
                            position: "absolute",
                            zIndex: 1,
                            top: 0,
                            bottom: 0,
                            right: 0,
                            width: "2px",
                            background: `linear-gradient(to left,
                                rgba(0, 0, 0, 0.1),
                                rgba(0, 0, 0, 0))`,
                            borderTopRightRadius: `${borderRadius}px`,
                            borderBottomRightRadius: `${borderRadius}px`,
                            mixBlendMode: "multiply",
                        }}
                    />
                </>
            )}

            {/* Tint Layer */}
            <div
                className="liquid-glass-tint"
                style={{
                    zIndex: 2,
                    position: "absolute",
                    inset: 0,
                    background: `rgba(${effectiveTintColor}, ${effectiveTintOpacity})`,
                    borderRadius: `${borderRadius}px`,
                }}
            />

            {/* Shine Layer */}
            <div
                className="liquid-glass-shine"
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 3,
                    overflow: "hidden",
                    boxShadow: innerShadow,
                    borderRadius: `${borderRadius}px`,
                    pointerEvents: "none",
                }}
            />

            {/* Content */}
            <div
                className="liquid-glass-text"
                style={{
                    zIndex: 4,
                    position: "relative",
                }}
            >
                {children}
            </div>
        </div>
        </>
    );
};
