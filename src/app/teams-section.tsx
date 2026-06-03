"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionTag } from "../components/section-tag";

export default function TeamsSection({ onGetStarted }: { onGetStarted: () => void }) {
    return (
        <section id="teams" className="py-30 bg-[#F9F9F9] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <SectionTag text="Teams" />
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6 leading-tight"
                    >
                        Invite your team. <br />
                        <span className="italic text-[#C68E17]">Create together.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-black/70 text-sm max-w-lg mx-auto"
                    >
                        Scale your brand consistency with centralized governance, unlimited collaborative power, and enterprise-grade asset management.
                    </motion.p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 md:gap-6 px-4 md:px-12">
                    {/* Box 1: Shared Brand System */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/team1.webp" 
                                alt="Shared brand system" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-2">Shared brand system</h3>
                            <p className="font-archivo text-black/50 text-sm max-w-[90%]">
                                Share the same brand system, references, and generated assets across your entire organization.
                            </p>
                        </div>
                    </motion.div>

                    {/* Box 2: Unlimited members */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/team2.webp" 
                                alt="Unlimited members" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-2">Unlimited members</h3>
                            <p className="font-archivo text-black/50 text-sm max-w-[90%]">
                                Add as many designers, marketers, or engineers as you need. At no extra cost.
                            </p>
                        </div>
                    </motion.div>

                    {/* Box 3: Unified billing & credits */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="relative aspect-[1.4/1] rounded-2xl border border-black/5 bg-black/[0.02] overflow-hidden flex items-center justify-center group">
                            <Image 
                                src="/uploads/team3.webp" 
                                alt="Unified billing & credits" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-playfair text-2xl text-black mb-2">Unified billing & credits</h3>
                            <p className="font-archivo text-black/50 text-sm max-w-[90%]">
                                One subscription, one invoice. Pooled credits for the whole team, no per-member caps.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
