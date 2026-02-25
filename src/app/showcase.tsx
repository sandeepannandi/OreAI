"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Showcase() {
    return (
        <section className="py-15 px-5 md:px-10 lg:px-20 bg-[#030303] border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6"
                    >
                        Design that feels like <br />
                        <span className="italic text-[#C68E17]">your brand.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-white/80 text-sm max-w-lg mx-auto"
                    >
                        Every asset you see here was constructed by Ore from a single URL. Experience the power of automated visual identity.
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-auto md:h-[600px] mb-20">
                    {/* Left Tall */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:col-span-1 md:row-span-2 rounded-[0.5rem] overflow-hidden border border-white/5 relative bg-white/[0.02]"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=1000"
                            className="w-full h-full object-cover"
                            alt="Brand portrait"
                        />

                    </motion.div>

                    {/* Top Middle Wide */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:col-span-2 md:row-span-1 rounded-[0.5rem] overflow-hidden border border-white/5 relative bg-white/[0.02]"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=1200"
                            className="w-full h-full object-cover"
                            alt="Lifestyle with callouts"
                        />

                    </motion.div>

                    {/* Top Right Square */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-1 md:row-span-1 rounded-[0.5rem] overflow-hidden border border-white/5 relative bg-white/[0.02] flex items-center justify-center p-12"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1621272036047-bb0f76bbc1ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dW5zcGFsc2h8ZW58MHx8MHx8fDA%3D"
                            className="w-full h-full object-cover"
                            alt="Product square"
                        />
                    </motion.div>

                    {/* Bottom Wide Banner */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="md:col-span-3 md:row-span-1 rounded-[0.5rem] overflow-hidden border border-white/5 bg-[#D6E2E9] relative flex flex-col items-center justify-center text-center p-10"
                    >
                        <div className="z-10 flex flex-col items-center">

                        </div>
                        {/* Abstract background glow */}
                        <div className="absolute top-[-50%] right-[-10%] w-[300px] h-[300px] bg-white/20 blur-[100px] rounded-full" />
                    </motion.div>
                </div>

                {/* Brand Selector Details */}
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-20 mb-10 w-full justify-between max-w-2xl px-5">
                        <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white/40 hover:text-white">
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <div className="flex flex-col items-center">
                            <h3 className="font-playfair text-2xl text-white mb-2 font-medium">aethera.boutique</h3>
                            <p className="font-archivo text-white/50 text-sm italic mb-1">Ethically sourced skin-care.</p>
                            <p className="font-archivo text-white/40 text-[12px]">Minimal, soft & elevated aesthetic.</p>
                        </div>

                        <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white/40 hover:text-white">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    <button className="px-6 py-2.5 rounded-lg bg-[#C68E17] font-archivo font-semibold text-white text-sm hover:bg-[#C68E17]/90 transition-all shadow-[0_10px_40px_rgba(198,142,23,0.3)]">
                        Try Your Brand
                    </button>
                </div>
            </div>
        </section>
    );
}
