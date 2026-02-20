import React from "react";
import { CheckCircle2, Ruler, Box, ShieldCheck } from "lucide-react";

export default function TechnicalValidation() {
    const standards = [
        {
            title: "Moisture Content",
            desc: "Electronic kiln-drying to 8-12% for international climate stability.",
            icon: Ruler,
        },
        {
            title: "Finishing Standards",
            desc: "Export-grade polyurethane and oil finishes for maximum durability.",
            icon: ShieldCheck,
        },
        {
            title: "Export Packaging",
            desc: "Double-walled crating and moisture-wicking protective layers.",
            icon: Box,
        },
        {
            title: "Joinery Precision",
            desc: "Traditional mortise and tenon joinery with CNC-refined precision.",
            icon: CheckCircle2,
        },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading mb-4 text-primary">
                        Export-Grade Engineering
                    </h2>
                    <p className="text-cta font-body max-w-2xl mx-auto font-bold uppercase tracking-widest text-xs">
                        Built to survive international environmental transitions with absolute precision.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {standards.map((s) => {
                        const Icon = s.icon;
                        return (
                            <div key={s.title} className="bg-white p-8 border border-primary/5 hover:border-cta/30 transition-all group shadow-sm hover:shadow-xl">
                                <Icon className="w-8 h-8 text-cta mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-lg font-heading mb-3 text-primary">{s.title}</h3>
                                <p className="text-sm text-primary/70 leading-relaxed font-body">
                                    {s.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
