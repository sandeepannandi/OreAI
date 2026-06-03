"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTag } from "../components/section-tag";

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-[#f9f9f9] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <SectionTag text="How it works" />
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6 leading-tight"
                    >
                        From brand to system, <br />
                        <span className="italic text-[#C68E17]">In three steps.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-black/70 text-sm max-w-lg mx-auto"
                    >
                        Our AI agent simplifies your entire brand production workflow into three effortless steps.
                    </motion.p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 md:gap-6 px-4 md:px-12">
                    {/* Step 1: Connect & Scan */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/work1.webp" 
                                alt="Connect and Scan" 
                                fill 
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-6">
                                <span className="text-black/15 font-archivo text-xl font-bold">01</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-3">Connect & Scan</h3>
                            <p className="font-archivo text-black/50 text-sm leading-relaxed max-w-[90%]">
                                Enter your URL and our AI agent mines your website for every visual nuance.
                            </p>
                        </div>
                    </motion.div>

                    {/* Step 2: Build Your System */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/work2.webp" 
                                alt="Build Your System" 
                                fill 
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-6">
                                <span className="text-black/15 font-archivo text-xl font-bold">02</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-3">Build Your System</h3>
                            <p className="font-archivo text-black/50 text-sm leading-relaxed max-w-[90%]">
                                AI constructs a living brand system and style guides automatically, ensuring everything stays on-brand.
                            </p>
                        </div>
                    </motion.div>

                    {/* Step 3: Scale Your Creative */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/work3.webp" 
                                alt="Scale Your Creative" 
                                fill 
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-6">
                                <span className="text-black/15 font-archivo text-xl font-bold">03</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-3">Scale Your Creative</h3>
                            <p className="font-archivo text-black/50 text-sm leading-relaxed max-w-[90%]">
                                Generate professional-grade assets, ads, and videos in seconds that perfectly match your brand.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
