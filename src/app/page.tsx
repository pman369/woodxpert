"use client";

import React, { useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Hero from "@/components/sections/Hero";
import GlobalDeliveryBanner from "@/components/sections/GlobalDeliveryBanner";
import TechnicalValidation from "@/components/sections/TechnicalValidation";
import EngineeringPath from "@/components/sections/EngineeringPath";
import CustomBuild from "@/components/sections/CustomBuild";
import Collections from "@/components/sections/Collections";
import Gallery from "@/components/sections/Gallery";
import Interiors from "@/components/sections/Interiors";
import About from "@/components/sections/About";
import WhatsAppButton from "@/components/WhatsAppButton";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import QuoteModal from "@/components/QuoteModal";
import MobileMenu from "@/components/MobileMenu";
import { Menu, Search, ShoppingBag } from "lucide-react";

export default function LandingPage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openDrawer = (data: any) => {
    setSelectedCaseStudy(data);
    setIsDrawerOpen(true);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/5">
        <div className="container mx-auto px-4 h-28 sm:h-40 flex items-center justify-between">
          <BrandLogo className="origin-left" />

          <div className="hidden lg:flex items-center gap-10">
            {["Collections", "Custom Build", "Gallery", "Interiors", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-base font-heading font-medium tracking-widest uppercase hover:text-cta transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <button className="p-2 hover:text-cta transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/coming-soon" className="hidden sm:flex p-2 hover:text-cta transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:text-cta transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-28 sm:pt-40">
        <Hero onOpenQuote={() => setIsQuoteModalOpen(true)} />
        <GlobalDeliveryBanner />
        <TechnicalValidation />
        <EngineeringPath />
        <Collections onOpenCaseStudy={openDrawer} />
        <CustomBuild />
        <Interiors onOpenCaseStudy={openDrawer} />
        <Gallery />
        <About />

        <WhatsAppButton />

        <CaseStudyDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          data={selectedCaseStudy}
          onOpenQuote={() => {
            setIsDrawerOpen(false);
            setIsQuoteModalOpen(true);
          }}
        />

        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
        />

        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Footer */}
        <footer id="contact" className="bg-primary text-white py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
              <div className="md:col-span-2">
                <BrandLogo className="mb-8" inverted />
                <p className="text-white/60 max-w-sm font-body leading-relaxed">
                  Precision-built, export-grade woodwork for high-end interiors worldwide.
                  Designed for longevity, sustainability, and cultural neutrality.
                </p>
              </div>
              <div>
                <h4 className="font-heading font-bold mb-8 uppercase tracking-widest text-sm text-cta">Global Presence</h4>
                <ul className="space-y-4 text-base text-white/60 font-body">
                  <li>Lagos, Nigeria</li>
                  <li>Accra, Ghana</li>
                </ul>
              </div>
              <div>
                <h4 className="font-heading font-bold mb-8 uppercase tracking-widest text-sm text-cta">Contact</h4>
                <div className="space-y-8 text-base text-white/60 font-body">

                  {/* Lagos Block */}
                  <div>
                    <h5 className="text-white font-heading font-bold text-sm uppercase tracking-widest mb-4">Lagos, Nigeria</h5>
                    <div className="space-y-2">
                      <p className="font-bold text-white/80">Contact Information</p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-24 pl-0 text-white/40">Phone:</span>
                        <a href="tel:+2348163637593" className="hover:text-cta transition-colors text-white/80">+234 816 363 7593</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-24 text-white/40">WhatsApp:</span>
                        <a href="https://wa.me/2348094473113" target="_blank" rel="noopener noreferrer" className="hover:text-cta transition-colors text-white/80">+234 809 447 3113</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-24 text-white/40">Email:</span>
                        <a href="mailto:info@woodxpertinteriors.com" className="hover:text-cta transition-colors text-white/80 truncate">info@woodxpertinteriors.com</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2 items-start">
                        <span className="w-24 shrink-0 text-white/40">Address:</span>
                        <span className="text-white/60">No.22 Unity Avenue Bako Estate, Ikorodu Road, Lagos</span>
                      </p>
                    </div>
                  </div>

                  {/* Accra Block */}
                  <div>
                    <h5 className="text-white font-heading font-bold text-sm uppercase tracking-widest mb-4">Accra, Ghana</h5>
                    <div className="space-y-2">
                      <p className="font-bold text-white/80">Contact Information</p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-24 text-white/40">Phone:</span>
                        <a href="tel:+233533683652" className="hover:text-cta transition-colors text-white/80">+233 533 683 652</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-20 text-white/40">WhatsApp:</span>
                        <a href="https://wa.me/233545742311" target="_blank" rel="noopener noreferrer" className="hover:text-cta transition-colors text-white/80">+233 545 742 311</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="w-20 text-white/40">Email:</span>
                        <a href="mailto:info@woodxpertinteriors.com" className="hover:text-cta transition-colors text-white/80 truncate">info@woodxpertinteriors.com</a>
                      </p>
                      <p className="flex flex-col sm:flex-row sm:gap-2 items-start">
                        <span className="w-20 shrink-0 text-white/40">Address:</span>
                        <span className="text-white/60">37 Tigernut Street, Dome Pillar 2, Accra - Ghana</span>
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-8 text-[10px] uppercase tracking-[0.2em] text-white/40 font-heading">
              <div>
                <p>© 2026 WOODXPERT INTERIORS NAIJA LTD.</p>
                <p className="mt-1">RC No: 9122097. ALL RIGHTS RESERVED.</p>
              </div>
              <div className="flex gap-8 items-center">
                <a href="#" className="hover:text-cta transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cta transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-cta transition-colors">Shipping Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
