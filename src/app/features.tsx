"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

import { SectionTag } from "../components/section-tag";

const features = [
    { id: "create", category: "CREATE IMAGES", title: "Studio Quality Visuals.", description: "Generate scroll-stopping product shots, sale banners, and carousels that look like they came from a professional studio.", image: "/uploads/f1.webp" },
    { id: "video", category: "VIDEO ENGINE", title: "Motion That Converts.", description: "Turn static brand assets into cinematic video content ready for ads, reels, and stories, fully on-brand, every frame.", image: "/uploads/f2.webp" },
    { id: "motion", category: "ANIMATION", title: "Animate Your Assets.", description: "Make image-to-motion loops, logo animations, and lightweight SVG motion without touching After Effects.", image: "/uploads/f7.webp" },
    { id: "edit", category: "EDIT IMAGES", title: "Surgical Precision Edits.", description: "Swap backgrounds, rewrite headlines, or replace products in any visual, without touching a design tool or opening a ticket.", image: "/uploads/f3.webp" },
    { id: "resize", category: "SMART RESIZE", title: "Every Format, Instantly.", description: "One asset becomes twenty. Resize and reformat for Instagram, LinkedIn, billboards, and everything in between, in a single click.", image: "/uploads/f4.webp" },
    { id: "ads", category: "ADS LIBRARY", title: "Steal Worthy Ad Inspo.", description: "Browse a curated library of high-performing ad creatives from the world's top brands. Find what works, then build your own.", image: "/uploads/f5.webp" },
    { id: "ideas", category: "IDEAS", title: "Your AI Creative Director.", description: "Get campaign angles, content calendars, and creative strategies generated from your unique brand DNA, not generic templates.", image: "/uploads/f6.webp" },
];

export default function Features() {
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Captures absolute viewport scroll position independent of parent layout restrictions
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section className="bg-white pt-30 pb-10 relative overflow-visible">
            {/* Header Section */}
            <div className="max-w-6xl mx-auto px-6 mb-20 text-center overflow-visible">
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

            {/* Scroll Track Container */}
            <div ref={containerRef} className="relative w-full overflow-visible">
                <div className="max-w-4xl mx-auto px-4 overflow-visible">
                    {features.map((card, i) => (
                        <IndividualCard 
                            key={card.id} 
                            index={i} 
                            totalCards={features.length} 
                            progress={scrollYProgress} 
                            {...card} 
                        />
                    ))}
                    {/* Spacer: gives the last card enough scroll track to overlap properly */}
                    <div className="h-[2vh] pointer-events-none" />
                </div>
            </div>
        </section>
    );
}

interface CardProps {
    id: string;
    title: string;
    description: string;
    category: string;
    image: string;
    index: number;
    totalCards: number;
    progress: MotionValue<number>;
}

// Sub-Component to handle mathematical scaling shifts
const IndividualCard = ({ title, description, category, image, index }: CardProps) => {
    return (
        /* Every card needs a tracking wrapper with bottom margin. 
           This margin creates the scroll space where the card stays pinned. */
        <div
            style={{ 
                position: "sticky", 
                top: "130px", // Standardized top to avoid staggered gaps
                zIndex: index + 10
            }}
            className="w-full mb-[40vh] last:mb-[10vh]"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full h-[440px] items-start md:h-[320px] bg-[#f6f6f5] border border-black/5 rounded-2xl p-6 md:p-0 flex flex-col md:flex-row items-center justify-between gap-10 text-black relative origin-top overflow-hidden"
            >
                {/* Left Side: Typography */}
                <div className="w-full md:w-1/2 flex flex-col items-start relative z-10 md:pt-8 md:pl-8">
                    <div className="mb-4 bg-[#C68E17]/10 px-3 py-1 rounded-md border border-[#C68E17]/10">
                        <span className="flex items-center justify-center text-center font-archivo text-[10px] font-semibold tracking-normal text-[#C68E17] uppercase">
                            {category}
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-playfair font-medium tracking-tight mb-2 leading-tight">
                        {title}
                    </h2>
                    <p className="text-[#666] font-archivo text-xs md:text-sm leading-relaxed max-w-sm">
                        {description}
                    </p>
                </div>

                {/* Right Side: Media Asset Container */}
                <div className="w-full md:w-1/2 h-full min-h-[220px] rounded-xl flex items-center justify-center relative overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        priority={index < 2}
                    />
                </div>
            </motion.div>
        </div>
    );
};
