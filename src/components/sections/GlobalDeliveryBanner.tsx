import React from "react";

export default function GlobalDeliveryBanner() {
    const regions = ["EU", "USA", "UAE", "UK", "Ghana", "South Africa", "Canada", "More"];

    return (
        <div className="bg-primary text-white py-6 overflow-hidden border-y border-cta/20 shadow-inner group">
            <div className="container mx-auto px-4 flex overflow-hidden mask-fade-sides">
                {/* Scroll Wrapper */}
                <div className="flex gap-10 whitespace-nowrap animate-scroll hover:[animation-play-state:paused] min-w-full">
                    {/* Content Block 1 */}
                    <div className="flex gap-10 items-center">
                        <span className="text-sm uppercase tracking-[0.3em] font-heading font-bold text-cta flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-cta rounded-full animate-pulse" />
                            Global Delivery
                        </span>
                        <div className="flex gap-8 items-center">
                            {regions.map((region) => (
                                <React.Fragment key={region}>
                                    <span className="text-base font-body tracking-wider hover:text-cta cursor-default transition-colors py-2 px-1 text-white/80">
                                        {region}
                                    </span>
                                    <div className="w-2 h-2 bg-cta/30 rounded-full" />
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Content Block 2 (Duplicate for loop) */}
                    <div className="flex gap-10 items-center" aria-hidden="true">
                        <span className="text-sm uppercase tracking-[0.3em] font-heading font-bold text-cta flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-cta rounded-full animate-pulse" />
                            Global Delivery
                        </span>
                        <div className="flex gap-8 items-center">
                            {regions.map((region) => (
                                <React.Fragment key={`${region}-duplicate`}>
                                    <span className="text-base font-body tracking-wider hover:text-cta cursor-default transition-colors py-2 px-1 text-white/80">
                                        {region}
                                    </span>
                                    <div className="w-2 h-2 bg-cta/30 rounded-full" />
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
