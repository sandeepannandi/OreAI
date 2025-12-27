"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ExtractingAssetsProps = {
    extractionUrl: string;
};

export default function ExtractingAssets({ extractionUrl }: ExtractingAssetsProps) {
    const [phase, setPhase] = useState<"initial" | "centered" | "top" | "revealed">("initial");

    useEffect(() => {
        // Timeline for the sequence
        const timer1 = setTimeout(() => setPhase("centered"), 100);
        const timer2 = setTimeout(() => setPhase("top"), 2000); // Give it time to be seen centered
        const timer3 = setTimeout(() => setPhase("revealed"), 3200); // Start cards after travel finishes

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.2, 0.8, 0.2, 1] as const
            }
        },
    };

    return (
        <div className="flex-1 bg-[#000] flex flex-col items-center justify-start py-10 px-4 md:px-12 overflow-y-auto scroll-hidden relative min-h-screen">

            {/* Title Container - Controlled exclusively by Framer Motion for smoothness */}
            <motion.div
                animate={{
                    minHeight: (phase === "centered" || phase === "initial") ? "80vh" : "12vh",
                    marginBottom: (phase === "centered" || phase === "initial") ? "0rem" : "3rem"
                }}
                transition={{
                    duration: 1.2,
                    ease: [0.65, 0, 0.35, 1] as const // Explicitly cast to const for TS
                }}
                className="w-full flex items-center justify-center z-20"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                        opacity: phase === "initial" ? 0 : 1,
                        y: phase === "initial" ? 20 : 0,
                        scale: phase === "centered" ? 1.1 : 1,
                    }}
                    transition={{
                        duration: 0.6,
                        ease: "easeOut"
                    }}
                    className="text-3xl md:text-4xl lg:text-5xl font-playfair text-white text-center tracking-tight"
                >
                    Extracting your brand identity
                </motion.h1>
            </motion.div>

            <AnimatePresence>
                {phase === "revealed" && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
                    >
                        {/* Card 1: Logo Placeholder */}
                        <motion.div
                            variants={cardVariants}
                            className="aspect-[3/2] bg-[#111] rounded-3xl flex items-center justify-center overflow-hidden border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                        >
                            <div className="w-4/5 h-4/5 bg-white rounded-2xl flex items-center justify-center shadow-inner">
                                <div className="text-8xl font-archivo font-bold text-black flex items-center justify-center">
                                    <span className="text-black">{`{`}</span>
                                    <span className="mx-2">B</span>
                                    <span className="text-black">{`}`}</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Card 2: Description */}
                        <motion.div
                            variants={cardVariants}
                            className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex items-center"
                        >
                            <p className="font-archivo text-[#ccc] text-[17px] leading-relaxed">
                                Bootstrap is a powerful, extensible, and feature-packed frontend toolkit. It enables developers to build and customize fast, responsive websites utilizing Sass, prebuilt grid systems, components, and robust JavaScript plugins.
                            </p>
                        </motion.div>

                        {/* Card 3: Link Preview */}
                        <motion.div
                            variants={cardVariants}
                            className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center"
                        >
                            <div className="flex items-center gap-4 mb-0 bg-[#1a1a1a] border border-[#222] rounded-tl-xl rounded-tr-xl px-4 py-3 w-fit">
                                <div className="w-6 h-6 bg-[#6f42c1] rounded-lg flex items-center justify-center text-[12px] font-bold text-white shadow-lg">B</div>
                                <span className="text-sm font-archivo font-medium text-white">Bootstrap · The most popular HTM...</span>
                            </div>
                            <div className="flex items-center gap-3 text-[#888] bg-[#080808] border border-[#222] rounded-bl-xl rounded-br-xl rounded-tr-xl px-5 py-4 w-full">
                                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span className="text-base font-archivo text-[#aaa]">{extractionUrl.replace("https://", "")}</span>
                            </div>
                        </motion.div>

                        {/* Tagline & Fonts Column */}
                        <div className="flex flex-col gap-3">
                            {/* Card 4: Tagline */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-start min-h-[180px]"
                            >
                                <span className="font-playfair text-[#888] text-[18px] mb-6 block">Tagline</span>
                                <p className="font-playfair text-2xl font-medium text-white italic leading-tight">
                                    "Build fast, responsive sites with Bootstrap."
                                </p>
                            </motion.div>

                            {/* Card: Fonts */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-start"
                            >
                                <span className="font-playfair text-[#888] text-[18px] mb-8 block">Fonts</span>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-[#222] pb-4">
                                        <span className="font-archivo text-white text-lg font-medium">Archivo</span>
                                        <span className="text-[#555] text-sm italic">Sans Serif</span>
                                    </div>
                                    <div className="flex items-center justify-between border-b border-[#222] pb-4">
                                        <span className="font-playfair text-white text-lg font-medium">Playfair Display</span>
                                        <span className="text-[#555] text-sm italic">Serif</span>
                                    </div>
                                    <div className="flex items-center justify-between pb-1">
                                        <span className="font-geist text-white text-lg font-medium">Geist</span>
                                        <span className="text-[#555] text-sm italic">Sans Serif</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Card 5: Screenshot Placeholder */}
                        <motion.div
                            variants={cardVariants}
                            className="bg-[#000] rounded-3xl overflow-hidden border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] relative h-full min-h-[350px]"
                        >
                            <Image
                                src="/screenshot.png"
                                alt="Website Screenshot"
                                fill
                                className="object-cover opacity-80"
                            />
                        </motion.div>

                        {/* Checklist & Colors Column */}
                        <div className="flex flex-col gap-3">
                            {/* Card 6: Checklist */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col"
                            >
                                <h3 className="font-playfair text-[#888] text-[18px] mb-10 block">Understanding the brand</h3>
                                <div className="space-y-6 flex-1">
                                    <div className="flex items-center gap-5">
                                        <div className="w-6 h-6 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center shadow-lg">
                                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="3">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        </div>
                                        <span className="font-archivo text-[15px] text-[#ccc]">Mapping visual patterns</span>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <div className="w-6 h-6 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center shadow-lg">
                                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="3">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        </div>
                                        <span className="font-archivo text-[15px] text-[#ccc]">Capturing the color palette</span>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <div className="w-6 h-6 border-[2px] border-[#333] rounded-full flex items-center justify-center animate-spin">
                                            <div className="w-full h-full border-t-2 border-[#C68E17] rounded-full"></div>
                                        </div>
                                        <span className="font-archivo text-[15px] text-[#ccc]">Learning the aesthetics</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Card 7: Colors */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#111] rounded-3xl p-10 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col"
                            >
                                <span className="font-playfair text-[#888] text-[18px] mb-8 block">Colors</span>
                                <div className="grid grid-cols-5 gap-4">
                                    <div className="flex flex-col gap-3">
                                        <div className="w-full aspect-square bg-[#6f42c1] rounded-xl border border-[#333] shadow-lg hover:scale-110 transition-transform"></div>
                                        <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-widest font-bold">#6F42C1</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <div className="w-full aspect-square bg-[#111] rounded-xl border border-[#333] shadow-lg hover:scale-110 transition-transform"></div>
                                        <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-widest font-bold">#111111</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <div className="w-full aspect-square bg-[#C68E17] rounded-xl border border-[#333] shadow-lg hover:scale-110 transition-transform"></div>
                                        <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-widest font-bold">#C68E17</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <div className="w-full aspect-square bg-[#0a0a0a] rounded-xl border border-[#333] shadow-lg hover:scale-110 transition-transform"></div>
                                        <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-widest font-bold">#0A0A0A</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
