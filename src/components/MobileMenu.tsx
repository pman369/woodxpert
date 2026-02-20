"use client";

import React from "react";
import Link from "next/link";
import { X, Search, ShoppingBag } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const navItems = ["Collections", "Custom Build", "Gallery", "Interiors", "About", "Contact"];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    return (
        <div className={`fixed inset-0 z-[100] transition-all duration-500 ease-in-out ${isOpen ? 'visible' : 'invisible'}`}>
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-primary/60 backdrop-blur-md transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Content Drawer */}
            <div className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-primary/5">
                        <BrandLogo className="scale-75" />
                        <button onClick={onClose} className="p-2 text-primary/40 hover:text-primary transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 px-8 py-12 overflow-y-auto">
                        <div className="space-y-8">
                            {navItems.map((item, index) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                                    onClick={onClose}
                                    className="block group"
                                    style={{ transitionDelay: `${index * 50}ms` }}
                                >
                                    <span className="text-[10px] uppercase tracking-[0.4em] text-cta font-heading font-bold mb-1 block group-hover:translate-x-2 transition-transform">
                                        0{index + 1}
                                    </span>
                                    <span className="text-3xl font-heading text-primary group-hover:text-cta transition-colors">
                                        {item}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </nav>

                    {/* Quick Actions */}
                    <div className="p-8 border-t border-primary/5 bg-primary/[0.02]">
                        <div className="flex flex-col gap-4">
                            <button className="flex items-center justify-center gap-3 bg-cta text-white py-4 font-heading font-bold uppercase tracking-widest text-xs">
                                <Search className="w-4 h-4" />
                                Search Catalogue
                            </button>
                            <Link
                                href="/coming-soon"
                                onClick={onClose}
                                className="flex items-center justify-center gap-3 border-2 border-primary text-primary py-4 font-heading font-bold uppercase tracking-widest text-xs"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                Digital Store
                            </Link>
                        </div>

                        <div className="mt-8 text-center">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-primary/40 font-heading font-bold">
                                © 2026 WOODXPERT INTERIORS
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
