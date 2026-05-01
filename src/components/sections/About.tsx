import React from "react";
import { Award, Globe2, ShieldCheck, Users } from "lucide-react";

export default function About() {
    const values = [
        {
            title: "Precision Engineering",
            desc: "Every piece is built to international tolerances, ensuring stability in any global climate.",
            icon: ShieldCheck,
        },
        {
            title: "African Craftsmanship",
            desc: "Rooted in the rich heritage of African woodworking, evolved with modern technology.",
            icon: Award,
        },
        {
            title: "Global Distribution",
            desc: "Advanced logistics network delivering premium woodwork from Lagos and Accra to the world.",
            icon: Globe2,
        },
        {
            title: "Client-Centric Design",
            desc: "Collaborating with architects and designers to deliver bespoke, vision-aligned solutions.",
            icon: Users,
        },
    ];

    return (
        <section id="about" className="py-32 bg-primary text-white relative overflow-hidden">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none grayscale">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grain" width="400" height="400" patternUnits="userSpaceOnUse">
                            <path d="M0 200 Q100 180 200 200 T400 200" stroke="white" strokeWidth="0.5" fill="none" />
                            <path d="M0 250 Q100 230 200 250 T400 250" stroke="white" strokeWidth="0.5" fill="none" />
                            <path d="M0 150 Q100 130 200 150 T400 150" stroke="white" strokeWidth="0.5" fill="none" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grain)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <span className="text-cta text-xs font-heading font-bold uppercase tracking-[0.4em] mb-6 block">
                            Our Heritage
                        </span>
                        <h2 className="text-4xl md:text-6xl font-heading mb-8 leading-tight tracking-tight">
                            Built in Africa. <br />
                            <span className="text-cta uppercase">Engineered for World.</span>
                        </h2>
                        <div className="space-y-6 text-lg text-white/70 font-body leading-relaxed max-w-xl">
                            <p>
                                WoodXpert Interiors Naija Ltd is a premier woodworking firm specializing in
                                export-grade furniture and bespoke interior solutions. Founded with a vision
                                to showcase the precision and artistry of African craftsmanship on a global stage.
                            </p>
                            <p>
                                Operating from our state-of-the-art facilities in Lagos and Accra, we utilize
                                advanced kiln-drying technologies and CNC-precision machining to ensure that
                                every piece meets international standards for durability and finish.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {values.map((v) => {
                            const Icon = v.icon;
                            return (
                                <div key={v.title} className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-all group">
                                    <Icon className="w-10 h-10 text-cta mb-6 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-lg font-heading mb-4 text-white uppercase tracking-widest leading-tight">
                                        {v.title}
                                    </h3>
                                    <p className="text-sm text-white/50 leading-relaxed font-body">
                                        {v.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-12 grayscale opacity-40">
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-2xl sm:text-3xl font-heading mb-1 tracking-tighter">Established</span>
                        <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.4em] text-cta">Since 2012</span>
                    </div>
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-2xl sm:text-3xl font-heading mb-1 tracking-tighter">15k+ Sq. Ft.</span>
                        <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.4em] text-cta">Workshop Space</span>
                    </div>
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-2xl sm:text-3xl font-heading mb-1 tracking-tighter">1,200+</span>
                        <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.4em] text-cta">Global Shipments</span>
                    </div>
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-2xl sm:text-3xl font-heading mb-1 tracking-tighter">240+</span>
                        <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.4em] text-cta">Artisans & Engineers</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
