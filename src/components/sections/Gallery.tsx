"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";

interface GalleryImage {
    id: string;
    src: string;
    alt: string;
    title: string;
    category: "Interiors" | "Craftsmanship" | "Products";
    aspectRatio: "square" | "portrait" | "landscape";
}

const GALLERY_IMAGES: GalleryImage[] = [
    {
        id: "1",
        src: "/assets/gallery/walk-in-closet.jpg",
        alt: "Bespoke mahogany walk-in closet with integrated LED lighting",
        title: "The Master Suite",
        category: "Interiors",
        aspectRatio: "portrait",
    },
    {
        id: "2",
        src: "/assets/gallery/wine-cabinet-dark.jpg",
        alt: "Handcrafted dark oak wine cabinet with precision joinery",
        title: "Curated Sommelier Unit",
        category: "Products",
        aspectRatio: "portrait",
    },
    {
        id: "3",
        src: "/assets/gallery/modern-shelving.jpg",
        alt: "Minimalist wall-mounted floating shelves in matte finish",
        title: "Floating Geometry",
        category: "Products",
        aspectRatio: "square",
    },
    {
        id: "4",
        src: "/assets/gallery/oak-dining-table.jpg",
        alt: "Solid oak dining table with live edge and hand-polished finish",
        title: "The Commmunity Table",
        category: "Interiors",
        aspectRatio: "square",
    },
    {
        id: "5",
        src: "/assets/gallery/leather-sofa.jpg",
        alt: "Bespoke executive leather sofa with artisanal stitching",
        title: "The Executive Lounge",
        category: "Products",
        aspectRatio: "landscape",
    },
    {
        id: "6",
        src: "/assets/gallery/integrated-bar.jpg",
        alt: "Architectural home bar with integrated lighting and glass shelving",
        title: "Private Bar Estate",
        category: "Interiors",
        aspectRatio: "portrait",
    },
    {
        id: "7",
        src: "/assets/gallery/chesterfield-sofa.jpg",
        alt: "Classic hand-tufted Chesterfield sofa in premium upholstery",
        title: "The Heritage Suite",
        category: "Products",
        aspectRatio: "landscape",
    },
    {
        id: "8",
        src: "/assets/gallery/retail-display.jpg",
        alt: "Precision-built retail display shelving with integrated lighting",
        title: "Bespoke Retail Concept",
        category: "Interiors",
        aspectRatio: "portrait",
    },
    {
        id: "9",
        src: "/assets/gallery/living-room-suite.jpg",
        alt: "Custom-built contemporary living room furniture suite",
        title: "Suburban Luxury",
        category: "Interiors",
        aspectRatio: "landscape",
    },
    {
        id: "10",
        src: "/assets/gallery/wood-slat-partition.jpg",
        alt: "Bespoke floor-to-ceiling wood slat room partition",
        title: "Slat Architecture",
        category: "Interiors",
        aspectRatio: "portrait",
    },
    {
        id: "11",
        src: "/assets/gallery/workshop-signage.jpg",
        alt: "The WoodXpert workshop entrance with brand signage",
        title: "WoodXpert Workshop",
        category: "Craftsmanship",
        aspectRatio: "landscape",
    },
    {
        id: "12",
        src: "/assets/gallery/upholstery-craft.jpg",
        alt: "Artisan hand-stitching premium furniture fabric",
        title: "The Artisan's Touch",
        category: "Craftsmanship",
        aspectRatio: "landscape",
    },
    {
        id: "13",
        src: "/assets/gallery/structural-joinery.jpg",
        alt: "Precision joinery of a custom bed frame being assembled",
        title: "Structural Integrity",
        category: "Craftsmanship",
        aspectRatio: "landscape",
    },
    {
        id: "14",
        src: "/assets/gallery/closet-framing.jpg",
        alt: "Large-scale walk-in closet carcass showing internal framing",
        title: "Architectural Storage",
        category: "Craftsmanship",
        aspectRatio: "landscape",
    },
    {
        id: "15",
        src: "/assets/gallery/lighted-vanity.jpg",
        alt: "Modern white vanity with integrated studio lighting",
        title: "The Glamour Station",
        category: "Products",
        aspectRatio: "portrait",
    },
    {
        id: "16",
        src: "/assets/gallery/luxury-bar-credenza.jpg",
        alt: "High-end oak bar credenza with mirrored backsplash and LED shelving",
        title: "Contemporary Lounge",
        category: "Interiors",
        aspectRatio: "portrait",
    },
    {
        id: "17",
        src: "/assets/gallery/modern-kitchen-cabinetry.jpg",
        alt: "Sleek charcoal and light grey kitchen cabinetry with integrated glass display",
        title: "Modern Culinaire",
        category: "Interiors",
        aspectRatio: "landscape",
    },
    {
        id: "18",
        src: "/assets/gallery/geometric-wine-rack.jpg",
        alt: "Geometric wall-mounted wine rack with matte black finish",
        title: "The Prism Rack",
        category: "Products",
        aspectRatio: "portrait",
    },
    {
        id: "19",
        src: "/assets/gallery/velvet-sectional-sofa.jpg",
        alt: "Premium navy velvet sectional sofa with fluted back detail",
        title: "The Velvet Suite",
        category: "Products",
        aspectRatio: "landscape",
    },
    {
        id: "20",
        src: "/assets/gallery/chair-frame-prototype.jpg",
        alt: "Prototype chair frame showing precision curvature and joint stability",
        title: "The Design Phase",
        category: "Craftsmanship",
        aspectRatio: "portrait",
    },
];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
    const [filter, setFilter] = useState<"All" | "Interiors" | "Craftsmanship" | "Products">("All");

    const filteredImages = filter === "All"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter(img => img.category === filter);

    // Close lightbox on escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedImage(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <section id="gallery" className="py-32 bg-background overflow-hidden border-t border-primary/5">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-xl">
                        <span className="text-cta text-xs font-heading font-bold uppercase tracking-[0.3em] mb-4 block">
                            The WoodXpert Portfolio
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 leading-tight">
                            Curated Masterpieces. <br />
                            <span className="text-secondary/50 italic">Built for the World.</span>
                        </h2>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 md:gap-8">
                        {["All", "Interiors", "Products", "Craftsmanship"].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat as any)}
                                className={`text-[10px] uppercase tracking-[0.2em] font-heading transition-all duration-300 relative pb-2 ${filter === cat ? "text-cta" : "text-secondary/40 hover:text-primary"}`}
                            >
                                {cat}
                                {filter === cat && (
                                    <span className="absolute bottom-0 left-0 w-full h-px bg-cta" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[250px]">
                    {filteredImages.map((image, index) => {
                        // Determine grid spanning based on index and filter
                        let spanClass = "lg:col-span-3 lg:row-span-1"; // Default

                        // Layout Pattern for 20 items to feel balanced
                        if (filter === "All") {
                            if (index === 0) spanClass = "lg:col-span-6 lg:row-span-2"; // Large feature
                            else if (index === 1) spanClass = "lg:col-span-3 lg:row-span-2"; // Tall
                            else if (index === 5) spanClass = "lg:col-span-3 lg:row-span-2"; // Tall
                            else if (index === 8) spanClass = "lg:col-span-6 lg:row-span-1"; // Wide
                            else if (index === 13) spanClass = "lg:col-span-6 lg:row-span-2"; // Feature 2
                            else if (index === 15) spanClass = "lg:col-span-3 lg:row-span-2"; // Tall
                            else if (index === 18) spanClass = "lg:col-span-6 lg:row-span-1"; // Wide
                        } else {
                            // Simpler grid for filtered views
                            if (index % 5 === 0) spanClass = "lg:col-span-6 lg:row-span-2";
                            else if (index % 3 === 0) spanClass = "lg:col-span-3 lg:row-span-2";
                        }

                        return (
                            <div
                                key={image.id}
                                className={`group relative overflow-hidden bg-primary/5 cursor-pointer rounded-sm border border-black/5 hover:border-cta/20 transition-colors duration-500 ${spanClass}`}
                                onClick={() => setSelectedImage(image)}
                            >
                                <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-black/20 transition-all duration-700" />

                                {/* Image Component */}
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority={index < 4}
                                />

                                {/* Info Overlay */}
                                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                                    <span className="text-cta text-[10px] uppercase tracking-[0.2em] font-heading mb-2">
                                        {image.category}
                                    </span>
                                    <h3 className="text-white text-xl font-heading mb-4">
                                        {image.title}
                                    </h3>
                                    <div className="w-10 h-px bg-white/40 group-hover:w-20 transition-all duration-700" />
                                </div>

                                {/* Corner Icon */}
                                <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <Maximize2 className="text-white w-5 h-5 stroke-1" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Credit */}
                <div className="mt-16 text-center">
                    <p className="text-secondary/40 text-[10px] uppercase tracking-[0.3em] font-heading">
                        Total Projects Verified: 842+ &bull; Export Ready
                    </p>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X className="w-8 h-8 stroke-1" />
                    </button>

                    <div
                        className="relative w-full max-w-6xl aspect-[4/3] md:aspect-[16/10] bg-primary/5 p-2 rounded-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            fill
                            className="object-contain"
                            sizes="90vw"
                            priority
                        />

                        {/* Lightbox Caption */}
                        <div className="absolute bottom-0 left-0 w-full p-6 text-center bg-gradient-to-t from-black via-black/80 to-transparent">
                            <span className="text-cta text-[10px] uppercase tracking-[0.3em] font-heading mb-1 block">
                                {selectedImage.category}
                            </span>
                            <h4 className="text-white text-lg sm:text-2xl font-heading mb-2">
                                {selectedImage.title}
                            </h4>
                            <p className="text-white/40 text-xs sm:text-sm font-body max-w-lg mx-auto line-clamp-2">
                                {selectedImage.alt}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
