"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTag } from "../components/section-tag";

const features = [
    { 
        id: "video", 
        title: "AI Video Engine", 
        description: "Turn static brand assets into cinematic video content ready for ads, reels, and stories.", 
        type: "tall",
        image: "/uploads/f_vid.webp",
        bullets: [
            "Cinematic transitions and motion",
            "On-brand color and style matching"
        ]
    },
    { 
        id: "studio", 
        title: "On-Brand Images", 
        description: "Generate scroll-stopping product shots and sale banners that convert.", 
        type: "short",
        image: null,
        bullets: [
            "Generate high-quality on-brand images",
            "Edit images with Ore",
            "Resize images for different platforms",
            "Download images in any format"
        ]
    },
    { 
        id: "brand", 
        title: "Brand DNA", 
        description: "Studio quality visuals automated by your unique brand identity.", 
        type: "tall",
        image: "/uploads/f_brand.webp",
        bullets: [
            "Consistent across all assets",
            "Accelerate production speed"
        ]
    },
    { 
        id: "ads", 
        title: "Ad Library", 
        description: "Browse curated high-performing ad creatives from top brands.", 
        type: "tall",
        image: "/uploads/f_ad.webp",
        bullets: [
            "Analyze winning strategies",
            "Recreate winning ads with your brand"
        ]
    },
    { 
        id: "motion", 
        title: "Motion Styles", 
        description: "Make image-to-motion loops and logo animations without complex tools.", 
        type: "short",
        image: null,
        bullets: [
            "Access to 100+ motion style templates",
            "Choose and alter anything",
            "No complex tools like After Effects",
            "Export anywhere"
        ]
    },
    { 
        id: "edit", 
        title: "Idea Collection", 
        description: "Swap backgrounds, rewrite headlines, or replace products with a click.", 
        type: "short",
        image: null,
        bullets: [
            "Generate assets from our idea collection",
            "Discover a collection of aesthetic styles",
            "Upload images for reference",
            "Add your own design styles"
        ]
    },
];

export default function Features() {
    return (
        <section id="features" className="pt-30 pb-30 relative overflow-hidden bg-white">
            {/* Header Section */}
            <div className="max-w-6xl mx-auto px-6 mb-20 text-center relative z-10">
                <SectionTag text="Features" />
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-playfair text-4xl md:text-5xl font-medium text-black mb-6"
                >
                    Your entire brand, <br />
                    <span className="italic text-[#C68E17]">automated by AI.</span>
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-archivo text-black/70 text-sm max-w-lg mx-auto"
                >
                    Stop wasting weeks on design. Ore transforms your website URL into a production-ready brand library in seconds.
                </motion.p>
            </div>

            {/* Bento Grid */}
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[220px] grid-flow-dense">
                    {features.map((feature, i) => (
                        <BentoCard key={feature.id} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BentoCard({ feature, index }: { feature: any; index: number }) {
    const isTall = feature.type === "tall";
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={`
                relative bg-[#f9f9f9] border border-black/5 rounded-xl p-8 flex flex-col justify-between 
                overflow-hidden transition-all duration-500
                ${isTall ? "row-span-2" : "row-span-1"}
            `}
        >
            {/* Content Top */}
            <div className="relative z-10">
                <h3 className="font-playfair text-2xl md:text-3xl font-medium text-black mb-4">
                    {feature.title}
                </h3>
                <ul className="space-y-1.5 mb-6">
                    {feature.bullets.map((bullet: string, j: number) => (
                        <li key={j} className="flex items-start gap-2 text-black/70 font-archivo text-sm leading-relaxed">
                            <span className="mt-2.5 w-1 h-1 rounded-full bg-black/70 shrink-0" />
                            {bullet}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Image Area */}
            {feature.image && (
                <div className="absolute right-0 bottom-0 w-[92%] h-[60%] overflow-hidden rounded-tl-lg border-t border-l border-black/5">
                    <Image 
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover object-top"
                    />
                </div>
            )}
        </motion.div>
    );
}
