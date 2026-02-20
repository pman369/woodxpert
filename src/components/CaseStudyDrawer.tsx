"use client";

import React from "react";
import Image from "next/image";
import { X, Ruler, Layers, ShieldCheck, Globe, ArrowRight } from "lucide-react";

interface CaseStudyDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    data: {
        title: string;
        category: string;
        desc: string;
        image: string;
        specs: {
            timber: string;
            finish: string;
            leadTime: string;
            durability: string;
        };
    } | null;
    onOpenQuote: () => void;
}

export default function CaseStudyDrawer({ isOpen, onClose, data, onOpenQuote }: CaseStudyDrawerProps) {
    if (!data) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[110] bg-primary/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={`fixed top-0 right-0 h-full w-full sm:w-[85%] md:w-[70%] max-w-2xl bg-white z-[120] shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-primary/40 hover:text-primary transition-colors z-[130] bg-white rounded-full p-2 shadow-sm"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="h-full overflow-y-auto custom-scrollbar">
                    {/* Hero Image */}
                    <div className="relative h-[40vh] w-full bg-primary/5">
                        <Image
                            src={data.image}
                            alt={data.title}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    </div>

                    <div className="p-8 md:p-12 -mt-20 relative z-10">
                        <span className="text-cta text-xs font-heading font-bold uppercase tracking-[0.4em] mb-4 block">
                            Case Study: {data.category}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-heading text-primary mb-6 leading-tight">
                            {data.title}
                        </h2>

                        <p className="text-lg text-primary/70 font-body mb-12 leading-relaxed">
                            {data.desc} Adopting a deterministic approach to luxury, this project utilizes our signature
                            kiln-drying process to ensure absolute stability in its final destination.
                        </p>

                        {/* Technical Specs Grid */}
                        <div className="grid grid-cols-2 gap-8 mb-16">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-cta/10 flex items-center justify-center text-cta shrink-0">
                                    <Layers className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 font-heading font-bold mb-1 block">Timber Source</span>
                                    <span className="text-sm font-bold uppercase font-heading">{data.specs.timber}</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-cta/10 flex items-center justify-center text-cta shrink-0">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 font-heading font-bold mb-1 block">Surface Finish</span>
                                    <span className="text-sm font-bold uppercase font-heading">{data.specs.finish}</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-cta/10 flex items-center justify-center text-cta shrink-0">
                                    <Ruler className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 font-heading font-bold mb-1 block">Production Precision</span>
                                    <span className="text-sm font-bold uppercase font-heading">0.5mm Tolerance</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-cta/10 flex items-center justify-center text-cta shrink-0">
                                    <Globe className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 font-heading font-bold mb-1 block">Global Lead Time</span>
                                    <span className="text-sm font-bold uppercase font-heading">{data.specs.leadTime}</span>
                                </div>
                            </div>
                        </div>

                        {/* Engineering Blueprint Graphic Placeholder */}
                        <div className="bg-primary/5 border border-primary/10 p-8 rounded-sm mb-16 relative overflow-hidden group">
                            <div className="absolute inset-0 opacity-5 pointer-events-none">
                                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                                    <pattern id="grid-blueprint" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="black" strokeWidth="0.5" />
                                    </pattern>
                                    <rect width="100%" height="100%" fill="url(#grid-blueprint)" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <h4 className="text-xs uppercase tracking-widest font-heading font-bold mb-4 text-primary">Technical Visualization</h4>
                                <div className="aspect-[21/9] flex items-center justify-center border border-primary/10 border-dashed">
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 italic">Structural Schematic Available on Request</span>
                                </div>
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={onOpenQuote}
                                className="flex-1 bg-cta text-white py-5 font-heading font-bold uppercase tracking-widest text-xs hover:bg-primary transition-all flex items-center justify-center gap-3 group"
                            >
                                Request Specific Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </button>
                            <button className="flex-1 border-2 border-primary text-primary py-5 font-heading font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all">
                                Download High-Res PDF
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
