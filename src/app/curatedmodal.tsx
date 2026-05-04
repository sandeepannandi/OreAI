"use client";

import { X, Info } from "lucide-react";
import Image from "next/image";

type CuratedModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAesthetic?: (aesthetic: string) => void;
};

const aesthetics = [
    {
        title: "Streetwear",
        color1: "bg-neutral-800",
        color2: "bg-neutral-700",
        color3: "bg-neutral-600",
        images: ["/uploads/1.webp", "/uploads/1.webp", "/uploads/1.webp"],
    },
    {
        title: "Editorial",
        color1: "bg-purple-900",
        color2: "bg-indigo-900",
        color3: "bg-blue-900",
        images: ["/uploads/21.webp", "/uploads/21.webp", "/uploads/21.webp"],
    },
    {
        title: "Brand Identity",
        color1: "bg-stone-300",
        color2: "bg-stone-400",
        color3: "bg-stone-500",
        light: true,
        images: ["/uploads/31.webp", "/uploads/31.webp", "/uploads/31.webp"],
    },
    {
        title: "3D logo",
        color1: "bg-sky-700",
        color2: "bg-cyan-700",
        color3: "bg-teal-700",
        images: ["/uploads/41.webp", "/uploads/41.webp", "/uploads/41.webp"],
    },
    {
        title: "Wax Stamp",
        color1: "bg-pink-500",
        color2: "bg-rose-500",
        color3: "bg-red-500",
        images: ["/uploads/51.webp", "/uploads/51.webp", "/uploads/51.webp"],
    },
    {
        title: "Product Shot",
        color1: "bg-green-700",
        color2: "bg-emerald-600",
        color3: "bg-lime-600",
        images: ["/uploads/61.webp", "/uploads/61.webp", "/uploads/61.webp"],
    },
    {
        title: "Billboard",
        images: ["/uploads/billboard1.webp", "/uploads/billboard1.webp", "/uploads/billboard1.webp"],
    },
    {
        title: "Storefront",
        images: ["/uploads/storefront.webp", "/uploads/storefront.webp", "/uploads/storefront.webp"],
    },
    {
        title: "Sneakers",
        images: ["/uploads/sneakers.webp", "/uploads/sneakers.webp", "/uploads/sneakers.webp"],
    },
    {
        title: "Neon lights",
        images: ["/uploads/neon.webp", "/uploads/neon.webp", "/uploads/neon.webp"],
    },
    {
        title: "Liquid chrome",
        images: ["/uploads/chrome.webp", "/uploads/chrome.webp", "/uploads/chrome.webp"],
    },
    {
        title: "Double exposure",
        images: ["/uploads/double.webp", "/uploads/double.webp", "/uploads/double.webp"],
    },
    {
        title: "Motion blur",
        images: ["/uploads/motion.webp", "/uploads/motion.webp", "/uploads/motion.webp"],
    },
    {
        title: "Infrared",
        images: ["/uploads/infrared.webp", "/uploads/infrared.webp", "/uploads/infrared.webp"],
    },
    {
        title: "Pixel art",
        images: ["/uploads/pixel.webp", "/uploads/pixel.webp", "/uploads/pixel.webp"],
    },
    {
        title: "Psychedelic",
        images: ["/uploads/psychedelic.webp", "/uploads/psychedelic.webp", "/uploads/psychedelic.webp"],
    },
    {
        title: "Ukiyo-e",
        images: ["/uploads/ukiyo.webp", "/uploads/ukiyo.webp", "/uploads/ukiyo.webp"],
    },
    {
        title: "Vaporwave",
        images: ["/uploads/vaporwave.webp", "/uploads/vaporwave.webp", "/uploads/vaporwave.webp"],
    },
    {
        title: "Vintage poster",
        images: ["/uploads/vintage.webp", "/uploads/vintage.webp", "/uploads/vintage.webp"],
    },
    {
        title: "Risograph",
        images: ["/uploads/risograph.webp", "/uploads/risograph.webp", "/uploads/risograph.webp"],
    },
    {
        title: "Vinyl record",
        images: ["/uploads/vinyl.webp", "/uploads/vinyl.webp", "/uploads/vinyl.webp"],
    },
    {
        title: "Screen print",
        images: ["/uploads/print.webp", "/uploads/print.webp", "/uploads/print.webp"],
    },
    {
        title: "Botanical",
        images: ["/uploads/botanical.webp", "/uploads/botanical.webp", "/uploads/botanical.webp"],
    },
    {
        title: "Blueprint",
        images: ["/uploads/blueprint.webp", "/uploads/blueprint.webp", "/uploads/blueprint.webp"],
    },
    {
        title: "Carved stone",
        images: ["/uploads/carved.webp", "/uploads/carved.webp", "/uploads/carved.webp"],
    },
    {
        title: "Enamel pin",
        images: ["/uploads/enamelpin.webp", "/uploads/enamelpin.webp", "/uploads/enamelpin.webp"],
    },
    {
        title: "Sticker sheet",
        images: ["/uploads/sticker.webp", "/uploads/sticker.webp", "/uploads/sticker.webp"],
    },
    {
        title: "Embroided patch",
        images: ["/uploads/embroidery.webp", "/uploads/embroidery.webp", "/uploads/embroidery.webp"],
    },
    {
        title: "Terrazzo",
        images: ["/uploads/terrazzo.webp", "/uploads/terrazzo.webp", "/uploads/terrazzo.webp"],
    },
];

export default function CuratedModal({ open, onClose, onSelectAesthetic }: CuratedModalProps) {
    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-all duration-300 ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                }`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`relative w-full max-w-3xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 pb-10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                    }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-playfair text-2xl font-semibold text-black">
                                Curated Aesthetics
                            </h2>
                        </div>
                        <p className="font-archivo text-sm text-[#888]">
                            Choose from a curated list of presets to generate brand imagery
                        </p>
                    </div>

                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {aesthetics.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => onSelectAesthetic?.(item.title)}
                            className="group flex flex-col items-start text-left transition-all"
                        >
                            <div className="w-full aspect-[4/3] relative flex items-center justify-center">
                                {item.images ? (
                                    <div className="relative w-full h-full flex items-center justify-center">
                                        {/* Back Card - Tilted Left */}
                                        <div className="absolute w-[90%] aspect-square rounded-xl overflow-hidden shadow-md transform -rotate-[5deg] transition-all duration-300 group-hover:-rotate-[10deg] group-hover:-translate-x-2 opacity-50 group-hover:opacity-100 bg-neutral-100">
                                            <Image src={item.images[2]} alt="" fill className="object-cover" />
                                        </div>

                                        {/* Middle Card - Straight */}
                                        <div className="absolute w-[90%] aspect-square rounded-xl overflow-hidden shadow-md transform rotate-0 transition-all duration-300 group-hover:-translate-y-2 z-10 opacity-80 group-hover:opacity-100 bg-neutral-100">
                                            <Image src={item.images[1]} alt="" fill className="object-cover" />
                                        </div>
                                        
                                        {/* Front Card - Tilted Right */}
                                        <div className="relative w-[90%] aspect-square rounded-2xl overflow-hidden shadow-md z-20 transform rotate-[6deg] transition-all duration-300 group-hover:rotate-[10deg] group-hover:translate-x-2 bg-neutral-100">
                                            <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
                                        </div>

                                        {/* Generate Button Overlay - Straight */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                                            <div className="px-4 py-1 bg-white/90 backdrop-blur-sm rounded-xl cursor-pointer">
                                                <span className="text-black font-archivo text-[12px] font-semibold">Generate</span>
                                            </div>
                                        </div>

                                        {/* Label Pill - Straight */}
                                        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 px-4 py-0 bg-white/90 backdrop-blur-md rounded-full shadow-xs z-40 transition-shadow">
                                            <span className="text-black font-archivo text-[12px] font-semibold tracking-tight whitespace-nowrap">
                                                {item.title}
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex gap-1">
                                        <div className={`w-12 h-12 rounded-lg ${item.color1}`} />
                                        <div className={`w-12 h-12 rounded-lg ${item.color2}`} />
                                        <div className={`w-12 h-12 rounded-lg ${item.color3}`} />
                                    </div>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
