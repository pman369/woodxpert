"use client";

import React, { useState } from "react";
import { X, ShieldCheck, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

interface VIPAccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function VIPAccessModal({ isOpen, onClose }: VIPAccessModalProps) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [email, setEmail] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"
                >
                    <X className="w-6 h-6" />
                </button>

                {!isSubmitted ? (
                    <div className="p-8 md:p-12">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-cta/20 rounded-full flex items-center justify-center border border-cta/30">
                                <ShieldCheck className="w-5 h-5 text-cta" />
                            </div>
                            <span className="text-cta text-[10px] uppercase tracking-[0.4em] font-heading font-bold">
                                Priority Access
                            </span>
                        </div>

                        <h2 className="text-3xl font-heading text-white mb-4">Join the VIP list.</h2>
                        <p className="text-white/50 font-body mb-8 leading-relaxed">
                            Request early access to our digital showroom. VIP members receive:
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "24h Early Access to New Collections",
                                "Complimentary White-Glove Shipping",
                                "Bespoke Customization Invitations",
                                "Direct Access to Master Artisans"
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-white/70 font-body">
                                    <CheckCircle2 className="w-4 h-4 text-cta mt-0.5 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-cta transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your email address"
                                    className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-sm font-body focus:outline-none focus:border-cta transition-all text-white"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-cta text-white py-4 font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 group"
                            >
                                Request Invitation <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 text-center py-20 flex flex-col items-center animate-in zoom-in-95 duration-500">
                        <div className="w-20 h-20 bg-cta/10 rounded-full flex items-center justify-center mb-8 border border-cta/20">
                            <CheckCircle2 className="w-10 h-10 text-cta" />
                        </div>
                        <h2 className="text-3xl font-heading text-white mb-4">Request Received.</h2>
                        <p className="text-white/50 font-body max-w-xs mx-auto mb-8">
                            We have added {email} to our priority list. You will be notified the moment our doors open.
                        </p>
                        <button
                            onClick={onClose}
                            className="text-[10px] uppercase tracking-[0.3em] font-heading font-bold text-cta border-b border-cta pb-1 hover:text-white hover:border-white transition-all"
                        >
                            Return to Preview
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
