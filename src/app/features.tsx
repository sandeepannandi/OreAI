"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Features() {
    const features = [
        {
            category: "CREATE IMAGES",
            title: "Create anything your brand needs — in seconds.",
            description: "A product shot for your website, a summer sale banner, an Instagram carousel – if your brand needs it, Ore makes it.",
            className: "md:col-span-6 bg-white/5",
            images: [
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
                "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
            ],
            isLarge: true
        },
        {
            category: "EDIT IMAGES",
            title: "Refine every detail with AI precision.",
            description: "Tweak headlines, swap products, or change backgrounds effortlessly. Perfect visuals, every time.",
            className: "md:col-span-3 bg-white/5",
            images: ["https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800"]
        },
        {
            category: "BRAND CONSULT",
            title: "Your AI strategic partner.",
            description: "Get instant insights on market positioning and brand voice from our trained AI consultants.",
            className: "md:col-span-3 bg-white/5",
            images: ["https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"]
        },
        {
            category: "SMART RESIZE",
            title: "One design, every platform.",
            description: "Instantly adapt your assets for Instagram, LinkedIn, or Google Ads with a single click.",
            className: "md:col-span-2 bg-white/5",
            images: ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"]
        },
        {
            category: "UPLOADS",
            title: "Turn photos into designer assets.",
            description: "Upload your raw product shots and watch Ore transform them into polished, branded content.",
            className: "md:col-span-2 bg-white/5",
            images: ["https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"]
        },
        {
            category: "4K QUALITY",
            title: "Pixel-perfect production.",
            description: "Generate and export high-resolution 4K visuals ready for print and large-scale digital displays.",
            className: "md:col-span-2 bg-white/5",
            images: ["https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"]
        },
    ];

    return (
        <section id="features" className="py-32 px-5 md:px-10 lg:px-20 bg-[#030303]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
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

                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className={`rounded-[1rem] p-8 border border-white/[0.08] overflow-hidden flex flex-col justify-between relative group ${feature.className}`}
                        >
                            <div className={feature.isLarge ? "max-w-md z-10" : "z-10"}>
                                <div className="mb-5">
                                    <span className="font-archivo text-[8px] font-bold tracking-[0.2em] text-[#C68E17] bg-[#C68E17]/10 px-3 py-1.5 rounded-lg border border-[#C68E17]/20 uppercase">
                                        {feature.category}
                                    </span>
                                </div>
                                <h3 className="font-playfair text-xl md:text-2xl font-medium text-white mb-3 leading-[1.2]">
                                    {feature.title}
                                </h3>
                                <p className="font-archivo text-white/50 text-[14px] leading-tight mb-10">
                                    {feature.description}
                                </p>

                                <button className="flex items-center gap-2 font-archivo font-bold text-white text-xs tracking-wide transition-all group/btn">
                                    Try Now <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                </button>
                            </div>

                            {feature.isLarge ? (
                                <div className="absolute right-[-3%] bottom-[-10%] w-[55%] h-[110%] hidden md:block select-none pointer-events-none">
                                    <div className="relative w-full h-full flex items-center justify-center">
                                        <div className="absolute top-[10%] left-0 w-[45%] aspect-[3/4] bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl rotate-[-5deg] overflow-hidden">
                                            <div className="p-4 border-b border-white/5 flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-white/20" />
                                                <div className="w-8 h-1 bg-white/10 rounded" />
                                            </div>
                                            <div className="p-4 flex flex-col items-center justify-center h-full gap-4">
                                                <div className="w-8 h-8 rounded-full border-2 border-dashed border-white/20 animate-spin-slow" />
                                                <div className="text-[10px] text-white/40 font-archivo">Analyzing...</div>
                                            </div>
                                        </div>
                                        <div className="absolute top-[22%] right-[10%] w-[50%] aspect-square bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl rotate-[5deg] overflow-hidden">
                                            <img src={feature.images[1]} className="w-full h-full object-cover opacity-60" />
                                        </div>
                                        <div className="absolute bottom-[10%] left-[10%] w-[55%] aspect-video bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl rotate-[-2deg] overflow-hidden">
                                            <img src={feature.images[2]} className="w-full h-full object-cover opacity-60" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-8 relative h-32 md:h-50 overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]">
                                    <img
                                        src={feature.images[0]}
                                        className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-600"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
            {/* Style override for spin animation */}
            <style jsx global>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 8s linear infinite;
                }
            `}</style>
        </section>
    );
}
