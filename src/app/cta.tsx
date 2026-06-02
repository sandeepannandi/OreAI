"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

interface CTAProps {
    isAuthed: boolean;
    onGetStarted: () => void;
}

export default function CTA({ isAuthed, onGetStarted }: CTAProps) {
    return (
        <section className="py-32 px-5 md:px-10">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6 tracking-tight"
                >
                    Ready to ship on-brand <br className="hidden md:block" /> assets?
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-archivo text-black/70 text-sm md:text-sm mb-10"
                >
                    Drop in your brand. Generate your assets in minutes.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    {isAuthed ? (
                        <Link
                            href="/brand"
                            className="group flex items-center gap-2 bg-[#C68E17] hover:bg-[#b07d14] text-white! px-8 py-2.5 rounded-full font-archivo font-semibold text-sm transition-all duration-300"
                        >
                            Go to Brands
                        </Link>
                    ) : (
                        <button
                            onClick={onGetStarted}
                            className="group flex items-center gap-2 bg-[#C68E17] hover:bg-[#b07d14] text-white! px-8 py-2.5 rounded-full font-archivo font-semibold text-sm transition-all duration-300"
                        >
                            Get Started
                        </button>
                    )}
                    <a
                        href="mailto:hello@itsore.com"
                        className="flex items-center gap-2 bg-black/5! hover:bg-black/10! border border-black/10! text-black px-8 py-2.5 rounded-full font-archivo font-semibold text-sm transition-all duration-300"
                    >
                        Contact Us
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
