import React from "react";
import { ArrowRight, Globe } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

interface HeroProps {
    onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {

    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
            {/* Background Pattern - Modern African Geometry */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="geo-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
                            <path d="M0 50L50 0M50 100L100 50M50 50L0 100M100 0L50 50" stroke="#171717" strokeWidth="1" fill="none" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#geo-pattern)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl">
                    {/* Brand Logo removed to avoid duplication with Navbar */}

                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading text-primary leading-[1.05] mb-10 tracking-tighter opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
                        Precision Crafted <br />
                        <span className="text-cta">For a Global Market.</span>
                    </h1>

                    <p className="text-lg md:text-2xl font-body text-primary/80 mb-12 max-w-2xl leading-relaxed opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards]">
                        Designed in Africa. Built for the World. Delivering export-grade woodwork engineered to international tolerances.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
                        <a
                            href="#collections"
                            className="bg-cta text-white px-10 py-5 text-lg font-heading font-semibold hover:bg-primary transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg hover:shadow-cta/20 hover:-translate-y-1"
                        >
                            Explore Collections
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                        </a>
                        <button
                            onClick={onOpenQuote}
                            className="border-2 border-cta text-cta px-10 py-5 text-lg font-heading font-semibold hover:bg-cta hover:text-white transition-all duration-300 flex items-center justify-center gap-3 hover:-translate-y-1"
                        >
                            Request Global Quote
                            <Globe className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="mt-20 flex gap-12 items-center grayscale opacity-50">
                        <span className="text-sm uppercase tracking-[0.2em] font-heading font-bold text-cta">Featured Projects:</span>
                        <span className="text-base font-body">Dubai Offices</span>
                        <span className="text-base font-body">London Residences</span>
                        <span className="text-base font-body">Lagos HQ</span>
                    </div>
                </div>
            </div>

            {/* Hero Visual Element - Wood Texture Hint */}
            <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none opacity-10">
                <BrandLogo showText={false} className="scale-[4] rotate-12" />
            </div>
        </section>
    );
}
