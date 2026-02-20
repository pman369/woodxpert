import Image from "next/image";
import { ArrowUpRight, Sofa, Bed, Lamp, Coffee } from "lucide-react";

interface InteriorsProps {
    onOpenCaseStudy: (data: any) => void;
}

const interiors = [
    {
        title: "Hospitality Suites",
        desc: "Custom-engineered furniture for boutique hotels and luxury resorts.",
        icon: Bed,
        image: "https://images.unsplash.com/photo-1616594839636-27adb8bf7322?q=80&w=1480&auto=format&fit=crop",
        category: "Hospitality",
        specs: { timber: "Solid Oak", finish: "High-Traffic Lacquer", leadTime: "12-16 Weeks", durability: "Heavy Commercial" }
    },
    {
        title: "Executive Workspaces",
        desc: "Precision-built desk systems and acoustic panelling for high-end offices.",
        icon: Coffee,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1470&auto=format&fit=crop",
        category: "Corporate",
        specs: { timber: "American Walnut", finish: "Hand-Rubbed Oil", leadTime: "8-12 Weeks", durability: "Office Standard" }
    },
    {
        title: "Residential Curation",
        desc: "Complete interior suites designed for longevity and cultural neutrality.",
        icon: Sofa,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1374&auto=format&fit=crop",
        category: "Residential",
        specs: { timber: "African Mahogany", finish: "Premium Wax", leadTime: "10-14 Weeks", durability: "Luxury Grade" }
    },
    {
        title: "Retail Environments",
        desc: "Modular shelving and display units engineered for high traffic.",
        icon: Lamp,
        image: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=1374&auto=format&fit=crop",
        category: "Retail",
        specs: { timber: "Birch Plywood & Ash", finish: "UV-Resistant Coat", leadTime: "6-10 Weeks", durability: "Extreme Traffic" }
    },
];

export default function Interiors({ onOpenCaseStudy }: InteriorsProps) {
    return (
        <section id="interiors" className="py-32 bg-background border-t border-primary/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
                    <div className="max-w-2xl">
                        <span className="text-cta text-xs font-heading font-bold uppercase tracking-[0.4em] mb-4 block">
                            Sector Expertise
                        </span>
                        <h2 className="text-4xl md:text-6xl font-heading text-primary leading-tight tracking-tight">
                            Integrated <br />
                            <span className="text-secondary/40 italic">Interior Solutions.</span>
                        </h2>
                    </div>
                    <div className="max-w-md pt-4">
                        <p className="text-primary/70 font-body leading-relaxed text-lg mb-8">
                            We provide comprehensive woodwork packages for large-scale projects,
                            ensuring design consistency from concept to final installation.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex flex-col">
                                <span className="text-2xl font-heading text-primary">120+</span>
                                <span className="text-[10px] uppercase tracking-widest text-cta font-bold">Hotels Outfitted</span>
                            </div>
                            <div className="w-px h-10 bg-primary/10 mx-4 mt-2" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-heading text-primary">450+</span>
                                <span className="text-[10px] uppercase tracking-widest text-cta font-bold">Office Fit-outs</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {interiors.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title} className="group flex flex-col lg:flex-row gap-8 items-center bg-primary/2 p-8 rounded-sm hover:bg-primary/5 transition-colors duration-500 cursor-pointer" onClick={() => onOpenCaseStudy(item)}>
                                <div className="relative w-full lg:w-48 aspect-square shrink-0 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                                    />
                                    <div className="absolute inset-0 bg-cta/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-white shadow-sm rounded-full">
                                            <Icon className="w-5 h-5 text-cta" />
                                        </div>
                                        <h3 className="text-xl font-heading text-primary group-hover:text-cta transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-primary/60 font-body text-sm leading-relaxed mb-6">
                                        {item.desc}
                                    </p>
                                    <button className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-heading font-bold text-primary group-hover:gap-4 transition-all">
                                        View Case Study <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
