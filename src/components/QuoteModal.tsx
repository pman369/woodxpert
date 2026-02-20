"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronRight, ChevronLeft, Send, Globe, Ruler, Building2, User } from "lucide-react";

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Step = 1 | 2 | 3 | 4;

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
    const [step, setStep] = useState<Step>(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        projectType: "",
        volume: "",
        destination: "",
        woodPreference: "",
        name: "",
        email: "",
        company: "",
        details: "",
    });

    // Reset state on close
    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setStep(1);
                setIsSuccess(false);
                setIsSubmitting(false);
            }, 300);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleNext = () => setStep((prev) => (prev + 1) as Step);
    const handleBack = () => setStep((prev) => (prev - 1) as Step);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const progress = (step / 4) * 100;

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-primary/95 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative w-full max-w-2xl bg-white rounded-sm overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-300">
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
                    <div
                        className="h-full bg-cta transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-primary/40 hover:text-primary transition-colors z-10"
                >
                    <X className="w-6 h-6" />
                </button>

                {!isSuccess ? (
                    <div className="p-8 md:p-12">
                        {/* Header */}
                        <div className="mb-10">
                            <span className="text-cta text-[10px] uppercase tracking-[0.4em] font-heading font-bold mb-2 block">
                                Step {step} of 4
                            </span>
                            <h2 className="text-3xl font-heading text-primary">
                                {step === 1 && "Project Scope"}
                                {step === 2 && "Global Logistics"}
                                {step === 3 && "Material & Details"}
                                {step === 4 && "Contact Information"}
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Step 1: Scope */}
                            {step === 1 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { id: 'residential', label: 'Residential Suite', icon: User },
                                        { id: 'commercial', label: 'Commercial Office', icon: Building2 },
                                        { id: 'hospitality', label: 'Hospitality/Hotel', icon: Globe },
                                        { id: 'custom', label: 'Bespoke Item', icon: Ruler },
                                    ].map((type) => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, projectType: type.id })}
                                            className={`flex items-center gap-4 p-6 border transition-all text-left group ${formData.projectType === type.id
                                                ? 'border-cta bg-cta/5'
                                                : 'border-gray-100 hover:border-cta/30'
                                                }`}
                                        >
                                            <type.icon className={`w-6 h-6 ${formData.projectType === type.id ? 'text-cta' : 'text-primary/20 group-hover:text-cta/50'}`} />
                                            <span className="font-heading font-bold text-sm uppercase tracking-widest">{type.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Step 2: Logistics */}
                            {step === 2 && (
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block group-focus-within:text-cta transition-colors">
                                            Destination Country
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. United Kingdom, UAE, USA"
                                            className="w-full border-b border-gray-200 py-3 font-body text-lg focus:outline-none focus:border-cta transition-colors"
                                            value={formData.destination}
                                            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                            autoFocus
                                        />
                                    </div>
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block group-focus-within:text-cta transition-colors">
                                            Approximate Quantity / Volume
                                        </label>
                                        <select
                                            className="w-full border-b border-gray-200 py-3 font-body text-lg focus:outline-none focus:border-cta transition-colors bg-transparent"
                                            value={formData.volume}
                                            onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                                        >
                                            <option value="">Select Scale</option>
                                            <option value="single">Single Unit / Prototype</option>
                                            <option value="batch">Small Batch (5-20 units)</option>
                                            <option value="container">Full Container Load</option>
                                            <option value="multiple">Multi-Container Project</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Material */}
                            {step === 3 && (
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block group-focus-within:text-cta transition-colors">
                                            Primary Timber Preference
                                        </label>
                                        <div className="flex flex-wrap gap-3">
                                            {['Mahogany', 'Oak', 'Ash', 'Teak', 'Walnut', 'Other'].map((wood) => (
                                                <button
                                                    key={wood}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, woodPreference: wood })}
                                                    className={`px-6 py-2 border text-xs uppercase tracking-widest font-heading font-bold transition-all ${formData.woodPreference === wood
                                                        ? 'bg-cta text-white border-cta'
                                                        : 'border-gray-200 text-primary/40 hover:border-cta/50'
                                                        }`}
                                                >
                                                    {wood}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block group-focus-within:text-cta transition-colors">
                                            Additional Project Details
                                        </label>
                                        <textarea
                                            placeholder="Tell us more about your design requirements..."
                                            className="w-full border border-gray-100 p-4 font-body text-sm min-h-[120px] focus:outline-none focus:border-cta transition-colors bg-gray-50/50"
                                            value={formData.details}
                                            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Contact */}
                            {step === 4 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full border-b border-gray-200 py-2 font-body focus:outline-none focus:border-cta transition-colors"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="group">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full border-b border-gray-200 py-2 font-body focus:outline-none focus:border-cta transition-colors"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="group md:col-span-2">
                                        <label className="text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 mb-2 block">Company / Architecture Firm</label>
                                        <input
                                            type="text"
                                            className="w-full border-b border-gray-200 py-2 font-body focus:outline-none focus:border-cta transition-colors"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="flex justify-between items-center pt-8 border-t border-gray-50">
                                {step > 1 ? (
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-heading font-bold text-primary/40 hover:text-primary transition-colors"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Back
                                    </button>
                                ) : <div />}

                                {step < 4 ? (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        disabled={step === 1 && !formData.projectType}
                                        className="bg-primary text-white px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-heading font-bold hover:bg-cta transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-3"
                                    >
                                        Continue <ChevronRight className="w-4 h-4" />
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !formData.email}
                                        className="bg-cta text-white px-10 py-4 text-[10px] uppercase tracking-[0.2em] font-heading font-bold hover:bg-primary transition-all shadow-lg shadow-cta/20 flex items-center gap-3"
                                    >
                                        {isSubmitting ? "Processing..." : "Submit Global Request"}
                                        <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 text-center flex flex-col items-center py-20 animate-in zoom-in-95 duration-500">
                        <div className="w-20 h-20 bg-cta/10 rounded-full flex items-center justify-center mb-8">
                            <Send className="w-10 h-10 text-cta" />
                        </div>
                        <h2 className="text-4xl font-heading text-primary mb-4">Request Sent.</h2>
                        <p className="text-primary/60 font-body max-w-sm mx-auto mb-10 leading-relaxed">
                            Our global logistics and engineering team has received your request.
                            We will analyze your project scope and contact you within 24-48 business hours.
                        </p>
                        <button
                            onClick={onClose}
                            className="border-2 border-primary text-primary px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-heading font-bold hover:bg-primary hover:text-white transition-all"
                        >
                            Return to Site
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
