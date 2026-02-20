"use client";

import React from "react";
import { Thermometer, PencilRuler, Hammer, PackageCheck } from "lucide-react";

const steps = [
    {
        title: "Thermal Stabilization",
        desc: "Electronic kiln-drying to 8-12% moisture content, making timber immune to global climate warping.",
        icon: Thermometer,
        stat: "8-12% MC",
        detail: "Standardized for UK, UAE, and USA climates."
    },
    {
        title: "Digital Blueprinting",
        desc: "Full CAD modeling and CNC-refined precision joinery to within 0.5mm tolerances.",
        icon: PencilRuler,
        stat: "0.5mm Precision",
        detail: "Deterministic assembly patterns."
    },
    {
        title: "Artisanal Refinement",
        desc: "Hybrid manufacturing process combining CNC efficiency with master-artisan hand-finishing.",
        icon: Hammer,
        stat: "100% Hand-Finished",
        detail: "Premium oil and polyurethane seals."
    },
    {
        title: "Logistics Engineering",
        desc: "Custom-built moisture-wicking crating for safe transit across oceans and continents.",
        icon: PackageCheck,
        stat: "ISPM-15 Certified",
        detail: "Export-grade protective layering."
    }
];

export default function EngineeringPath() {
    return (
        <section className="py-32 bg-[#050505] text-white relative overflow-hidden">
            {/* Background Decorative Line */}
            <div className="absolute left-1/2 top-0 w-px h-full bg-gradient-to-b from-transparent via-cta/20 to-transparent hidden lg:block" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-24">
                    <span className="text-cta text-xs font-heading font-bold uppercase tracking-[0.5em] mb-4 block">
                        The Precision Journey
                    </span>
                    <h2 className="text-4xl md:text-6xl font-heading mb-8">
                        The Science of <span className="text-cta italic font-body lowercase tracking-normal">longevity.</span>
                    </h2>
                    <p className="text-white/40 font-body max-w-2xl mx-auto text-lg leading-relaxed">
                        We don't just build furniture; we engineer it to withstand the environment
                        of any city on Earth, from the humidity of Lagos to the dry heat of Dubai.
                    </p>
                </div>

                <div className="space-y-12 lg:space-y-0">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        const isEven = index % 2 === 0;

                        return (
                            <div key={step.title} className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                                {/* Content */}
                                <div className={`w-full lg:w-1/2 ${isEven ? 'lg:pr-24 lg:text-right text-center' : 'lg:pl-24 lg:text-left text-center'}`}>
                                    <div className={`p-8 bg-white/5 border border-white/10 hover:border-cta/30 transition-all group rounded-sm`}>
                                        <div className={`flex items-center gap-4 mb-6 ${isEven ? 'lg:flex-row-reverse justify-center' : 'lg:flex-row justify-center'} lg:justify-start`}>
                                            <div className="w-12 h-12 bg-cta/10 rounded-full flex items-center justify-center text-cta group-hover:bg-cta group-hover:text-white transition-all duration-500">
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <span className="text-cta text-2xl font-heading font-bold">{step.stat}</span>
                                        </div>
                                        <h3 className="text-xl font-heading mb-4 text-white uppercase tracking-widest">{step.title}</h3>
                                        <p className="text-white/50 font-body leading-relaxed mb-4">
                                            {step.desc}
                                        </p>
                                        <p className="text-[10px] uppercase tracking-[0.2em] font-heading text-cta font-bold lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                            {step.detail}
                                        </p>
                                    </div>
                                </div>

                                {/* Center Node */}
                                <div className="hidden lg:flex w-12 h-12 bg-primary border-4 border-cta rounded-full z-20 items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                                    <div className="w-2 h-2 bg-cta rounded-full" />
                                </div>

                                {/* Spacer for the other side */}
                                <div className="hidden lg:block lg:w-1/2" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
