"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTag } from "../components/section-tag";

const faqs = [
    {
        q: "What does Ore generate?",
        a: "Ore scans your site to build a living brand system, including colors, typography, logo lockups, and exportable assets.",
    },
    {
        q: "Do I need design files to start?",
        a: "No. Just provide your website URL and Ore will extract the brand patterns automatically.",
    },
    {
        q: "How are credits used?",
        a: "Each full brand generation consumes one credit. Credits reset monthly on paid plans.",
    },
    {
        q: "Can I export assets?",
        a: "Yes. You can export logos, palettes, and typography tokens for design and code handoff.",
    },
    {
        q: "Is there team access?",
        a: "Scale and higher plans support multi-seat access with shared brand systems.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-22 px-5 md:px-10 lg:px-20 bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": faqs.map((faq) => ({
                            "@type": "Question",
                            "name": faq.q,
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": faq.a
                            }
                        }))
                    })
                }}
            />
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <SectionTag text="FAQ" />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6"
                    >
                        FAQs
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-black/70 text-sm"
                    >
                        Answers to common questions about Ore.
                    </motion.p>
                </div>

                <div className="space-y-2">
                    {faqs.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={item.q}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="rounded-xl border border-black/5 bg-[#fafafa] overflow-hidden"
                            >
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between gap-4 py-3 px-6 text-left transition-colors hover:bg-black/[0.02]"
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                >
                                    <span className="font-archivo text-base md:text-md font-medium text-black">
                                        {item.q}
                                    </span>
                                    <span
                                        className={`text-[#C68E17] text-2xl transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                                            }`}
                                    >
                                        +
                                    </span>
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 mt-[-4px]">
                                                <p className="font-archivo text-sm md:text-base text-black/60 leading-relaxed max-w-2xl">
                                                    {item.a}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>


            </div>
        </section>
    );
}
