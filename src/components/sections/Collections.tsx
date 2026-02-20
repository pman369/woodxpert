import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface CollectionsProps {
    onOpenCaseStudy: (data: any) => void;
}

const collections = [
    {
        title: "Nordic Minimalist",
        desc: "Light woods, clean lines, and functional elegance.",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1470&auto=format&fit=crop",
        category: "Ash / Oak",
        specs: { timber: "European Ash", finish: "Matte Natural Oil", leadTime: "8-10 Weeks", durability: "High Traffic Rated" }
    },
    {
        title: "African Modern",
        desc: "Export-grade mahogany with subtle geometric precision.",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
        category: "Mahogany / Walnut",
        specs: { timber: "African Mahogany", finish: "Hand-Rubbed Polyurethane", leadTime: "10-12 Weeks", durability: "Tropical Climate Stabilized" }
    },
    {
        title: "Japandi Fusion",
        desc: "The perfect balance of Japanese Zen and Scandinavian warmth.",
        image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=1470&auto=format&fit=crop",
        category: "Teak / Ash",
        specs: { timber: "Plantation Teak", finish: "Invisible UV Lacquer", leadTime: "12-14 Weeks", durability: "Lifetime Structural Guarantee" }
    },
    {
        title: "Industrial Loft",
        desc: "Robust dark wood paired with CNC-refined metal accents.",
        image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1480&auto=format&fit=crop",
        category: "Dark Oak / Steel",
        specs: { timber: "Smoked Oak", finish: "Satin Hardwax Oil", leadTime: "9-11 Weeks", durability: "Commercial Grade" }
    },
];

export default function Collections({ onOpenCaseStudy }: CollectionsProps) {
    return (
        <section id="collections" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-xs uppercase tracking-[0.4em] text-cta font-heading font-bold mb-4 block">
                            Global Collections
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-primary leading-tight">
                            Curated Styles for <br className="hidden md:block" /> International Living.
                        </h2>
                    </div>
                    <p className="text-primary/70 font-body max-w-sm">
                        Each collection is engineered to withstand diverse climates while maintaining
                        the uncompromising aesthetic of modern luxury.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {collections.map((item) => (
                        <div key={item.title} className="group cursor-pointer" onClick={() => onOpenCaseStudy(item)}>
                            <div className="relative aspect-16/10 overflow-hidden bg-white mb-6 shadow-sm hover:shadow-xl transition-all duration-700 ease-out">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
                                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-lg">
                                    <ArrowUpRight className="w-5 h-5 text-primary" />
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-cta font-heading font-bold mb-2 block border-l-2 border-transparent group-hover:border-cta pl-0 group-hover:pl-3 transition-all duration-300">
                                        {item.category}
                                    </span>
                                    <h3 className="text-2xl font-heading text-primary mb-2 group-hover:text-cta transition-colors duration-300">
                                        {item.title}
                                    </h3>
                                    <p className="text-primary/60 font-body text-sm leading-relaxed max-w-xs group-hover:text-primary/80 transition-colors">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
