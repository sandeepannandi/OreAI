"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import EditImageAnimation from "@/components/features/EditImageAnimation";
import SmartResizeAnimation from "@/components/features/SmartResizeAnimation";
import AdsLibraryAnimation from "@/components/features/AdsLibraryAnimation";

const features = [
    {
        id: "edit",
        category: "EDIT IMAGES",
        title: "AI Precision.",
        description: "Tweak headlines, swap products, or change backgrounds.",
        image: "/uploads/edit.png",
        animation: <EditImageAnimation />
    },
    {
        id: "resize",
        category: "SMART RESIZE",
        title: "One Click.",
        description: "Instantly adapt assets for every platform.",
        image: "/uploads/travelpack.jpg",
        animation: <SmartResizeAnimation />
    },
    {
        id: "ads",
        category: "ADS LIBRARY",
        title: "Access 10,000+ winning ad creative.",
        description: "Explore high-performing ads from top brands and build your own with AI.",
        image: "/uploads/billboard1.webp",
        animation: <AdsLibraryAnimation />
    },
    {
        id: "create",
        category: "CREATE IMAGES",
        title: "Brand Native Assets.",
        description: "Product shots, sale banners, and carousels – Ore makes it.",
        image: "/uploads/beverage.jpg",
    },
    {
        id: "video",
        category: "VIDEO ENGINE",
        title: "Cinematic Brand Motion.",
        description: "Construct full-scale brand videos in seconds. Just type your vision and watch Ore animate.",
        image: "/uploads/trainhard.jpg",
    },
    {
        id: "quality",
        category: "4K QUALITY",
        title: "Pixel Perfect.",
        description: "High-resolution visuals ready for print and digital.",
        image: "/uploads/marshall.jpg",
    },
    {
        id: "ideas",
        category: "IDEAS",
        title: "AI Creative Strategist.",
        description: "Get campaign ideas and visual concepts based on your brand DNA.",
        image: "/uploads/blueprint.webp",
    },
    {
        id: "consult",
        category: "BRAND CONSULT",
        title: "Strategic Partner.",
        description: "Instant insights on market positioning and voice.",
        image: "/uploads/botanical.webp",
    }
];

function FeatureContent({ feature, index, isActive }: { feature: typeof features[0], index: number, isActive: boolean }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.5 });

    return (
        <div 
            ref={ref}
            className="min-h-[60vh] flex items-center justify-center py-20"
            id={`feature-${index}`}
        >
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                className="relative w-full aspect-video rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.08] shadow-2xl"
            >
                {feature.animation ? (
                    feature.animation
                ) : (
                    <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover"
                    />
                )}
                
                {/* Dot Pattern Overlay */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle, #C68E17 1px, transparent 1px)', backgroundSize: '16px 16px' }} 
                />
            </motion.div>
        </div>
    );
}

export default function Features() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    // Track which feature is in view
    useEffect(() => {
        const observers = features.map((_, index) => {
            return new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveIndex(index);
                    }
                },
                { threshold: 0.5, rootMargin: "-10% 0px -10% 0px" }
            );
        });

        features.forEach((_, index) => {
            const el = document.getElementById(`feature-${index}`);
            if (el) observers[index].observe(el);
        });

        return () => observers.forEach(o => o.disconnect());
    }, []);

    return (
        <section id="features" className="py-32 px-5 md:px-10 lg:px-10 bg-[#030303] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6"
                    >
                        Your entire brand, <br />
                        <span className="italic text-[#C68E17]">automated by AI.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-white/80 text-sm max-w-lg mx-auto"
                    >
                        Stop wasting weeks on design. Ore transforms your website URL into a production-ready brand library in seconds.
                    </motion.p>
                </div>

                <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
                    {/* Left Sticky Navigation */}
                    <div className="lg:w-1/3 order-2 lg:order-1">
                        <div className="sticky top-40 flex flex-col border-t border-white/10">
                            {features.map((feature, index) => (
                                <button
                                    key={feature.id}
                                    onClick={() => {
                                        document.getElementById(`feature-${index}`)?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`group relative flex items-center w-full px-6 py-8 transition-all duration-500 border-b border-white/10 text-left
                                        ${activeIndex === index ? 'bg-[#C68E17] text-white' : 'hover:bg-white/[0.02] text-white/40'}
                                    `}
                                >
                                    {/* Number Box */}
                                    <div className={`
                                        w-8 h-8 flex items-center justify-center rounded-sm text-[10px] font-bold mr-6 transition-colors duration-500
                                        ${activeIndex === index ? 'bg-white text-[#C68E17]' : 'bg-white/10 text-white/40'}
                                    `}>
                                        {(index + 1).toString().padStart(2, '0')}
                                    </div>
                                    
                                    <div className="flex flex-col">
                                        <span className={`text-[10px] tracking-widest font-archivo mb-1 transition-colors duration-500
                                            ${activeIndex === index ? 'text-white/80' : 'text-[#C68E17]'}
                                        `}>
                                            {feature.category}
                                        </span>
                                        <h3 className="font-playfair text-lg md:text-xl font-medium uppercase tracking-wider">
                                            {feature.title.replace('.', '')}
                                        </h3>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Scrolling Content */}
                    <div className="lg:w-2/3 order-1 lg:order-2">
                        <div className="space-y-0">
                            {features.map((feature, index) => (
                                <FeatureContent 
                                    key={feature.id} 
                                    feature={feature} 
                                    index={index} 
                                    isActive={activeIndex === index} 
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

