"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import VIPAccessModal from "@/components/VIPAccessModal";
import { ArrowLeft, ShoppingBag, Bell, ShieldCheck } from "lucide-react";

export default function ComingSoon() {
    const [isVIPModalOpen, setIsVIPModalOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Countdown logic
    const [timeLeft, setTimeLeft] = useState({
        days: 14,
        hours: 8,
        minutes: 42,
        seconds: 15
    });

    useEffect(() => {
        setMounted(true);
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <main className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid-cs" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-cs)" />
                </svg>
            </div>

            {/* Glowing Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cta/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center max-w-4xl w-full">
                <Link href="/" className="mb-12 group transition-transform hover:scale-105">
                    <BrandLogo inverted />
                </Link>

                <div className="mb-10 relative">
                    <div className="bg-cta/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 relative z-10 border border-cta/20">
                        <ShoppingBag className="w-8 h-8 text-cta" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading mb-8 tracking-tighter leading-none">
                    Digital Showroom <br />
                    <span className="text-cta italic font-body lowercase tracking-normal">launching soon.</span>
                </h1>

                {/* Countdown Timer */}
                <div className="flex gap-4 md:gap-12 mb-12">
                    {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Min", value: timeLeft.minutes },
                        { label: "Sec", value: timeLeft.seconds },
                    ].map((item) => (
                        <div key={item.label} className="flex flex-col items-center">
                            <span className="text-3xl md:text-5xl font-heading text-white">{mounted ? String(item.value).padStart(2, '0') : '--'}</span>
                            <span className="text-[10px] uppercase tracking-[0.3em] text-cta font-heading font-bold mt-2">{item.label}</span>
                        </div>
                    ))}
                </div>

                <p className="text-white/50 font-body text-lg mb-12 leading-relaxed max-w-2xl mx-auto">
                    We are currently curated our signature export-grade collections for online debut.
                    VIP members will receive 24h early access and white-glove shipping codes.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-3 border border-white/20 px-8 py-4 font-heading font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Explore Projects
                    </Link>

                    <button
                        onClick={() => setIsVIPModalOpen(true)}
                        className="inline-flex items-center justify-center gap-3 bg-cta text-white px-8 py-4 font-heading font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 group shadow-lg shadow-cta/20"
                    >
                        <ShieldCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Request VIP Invite
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-20 w-full max-w-md mx-auto">
                    <div className="flex justify-between items-end mb-4">
                        <span className="text-[10px] uppercase tracking-[0.2em] font-heading font-bold text-white/40">Deployment Progress</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-heading font-bold text-cta">84%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-cta w-[84%] relative">
                            <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-r from-transparent to-white/40 animate-pulse" />
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-white/10 w-full grid grid-cols-3 gap-8 grayscale opacity-30">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-heading font-bold uppercase tracking-widest">Inventory</span>
                        <span className="text-xs uppercase tracking-tighter">Stock Verification</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-heading font-bold uppercase tracking-widest">Curation</span>
                        <span className="text-xs uppercase tracking-tighter">Photography Layer</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-heading font-bold uppercase tracking-widest">Integration</span>
                        <span className="text-xs uppercase tracking-tighter">Payment Engine</span>
                    </div>
                </div>
            </div>

            <VIPAccessModal
                isOpen={isVIPModalOpen}
                onClose={() => setIsVIPModalOpen(false)}
            />

            {/* Bottom Corner ID */}
            <div className="absolute bottom-8 right-8 font-mono text-[8px] text-white/20 flex gap-12 uppercase tracking-[0.3em]">
                <span className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                    System Active
                </span>
                <span>WOODXPERT_COMMERCE_V1.1_STABLE</span>
            </div>
        </main>
    );
}
