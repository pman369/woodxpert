"use client";

import React from "react";

interface BrandLogoProps {
    className?: string;
    showText?: boolean;
    inverted?: boolean;
}

export default function BrandLogo({ className = "", showText = true, inverted = false }: BrandLogoProps) {
    const textColor = inverted ? "text-white" : "text-primary";
    const subTextColor = inverted ? "text-white/60" : "text-primary/60";
    const primaryColor = inverted ? "#FFFFFF" : "#171717";
    const accentColor = "#D4AF37";

    return (
        <div className={`flex items-center gap-6 ${className}`}>
            {/* Round Brand Mark */}
            <div className="relative w-20 h-20 sm:w-32 sm:h-32 shrink-0 transition-transform duration-500 hover:scale-105">
                <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full drop-shadow-xl"
                >
                    {/* Outer Gold Ring */}
                    <circle cx="50" cy="50" r="48" fill={accentColor} />

                    {/* Saw Blade Outline (Primary Color) */}
                    <path
                        d="M50 10 L55 20 L65 15 L65 26 L75 25 L72 35 L81 38 L75 47 L83 53 L74 60 L78 70 L68 73 L68 84 L58 83 L53 93 L43 89 L35 96 L31 85 L20 85 L20 74 L10 70 L17 61 L10 53 L20 47 L16 36 L26 36 L26 25 L36 29 L41 19 Z"
                        fill={primaryColor}
                    />

                    {/* Inner Gold Circle */}
                    <circle cx="50" cy="50" r="28" fill={accentColor} />

                    {/* Hammer & Saw Icon Centerpiece (White) */}
                    <path
                        d="M42 35 L48 35 L48 65 L42 65 Z"
                        fill="white"
                    />
                    <path
                        d="M38 30 L52 30 L52 38 L38 38 Z"
                        fill="white"
                    />
                    <path
                        d="M55 40 L65 50 L45 70 L35 60 Z"
                        fill="white"
                        className="opacity-80"
                    />

                    {/* Bottom Slogan Ribbon (Primary Color) */}
                    <path
                        d="M15 75 Q50 95 85 75 L85 85 Q50 105 15 85 Z"
                        fill={primaryColor}
                    />
                    <text
                        x="50"
                        y="82"
                        textAnchor="middle"
                        fill="white"
                        fontSize="4.5"
                        className="font-heading font-bold uppercase tracking-[0.2em]"
                    >
                        Your comfort is our pride
                    </text>
                </svg>
            </div>

            {/* Logotype */}
            {showText && (
                <div className="flex flex-col">
                    <div className={`font-heading text-3xl sm:text-5xl font-black tracking-tighter ${textColor} leading-none flex flex-col`}>
                        <span>WOODXPERT</span>
                        <span className="text-cta">INTERIORS</span>
                    </div>
                    <span className={`font-heading text-[12px] sm:text-[14px] uppercase tracking-[0.6em] ${subTextColor} mt-1 sm:mt-2 font-bold`}>
                        NAIJA LTD
                    </span>
                </div>
            )}
        </div>
    );
}
