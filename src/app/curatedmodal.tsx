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
        title: "Streetwear Merch",
        color1: "bg-neutral-800",
        color2: "bg-neutral-700",
        color3: "bg-neutral-600",
        images: ["/uploads/1.webp", "/uploads/2.webp", "/uploads/4.webp"],
    },
    {
        title: "Premium Editorial",
        color1: "bg-purple-900",
        color2: "bg-indigo-900",
        color3: "bg-blue-900",
        images: ["/uploads/21.webp", "/uploads/22.webp", "/uploads/23.webp"],
    },
    {
        title: "Elevated Brand Identity",
        color1: "bg-stone-300",
        color2: "bg-stone-400",
        color3: "bg-stone-500",
        light: true,
        images: ["/uploads/31.webp", "/uploads/32.webp", "/uploads/33.webp"],
    },
    {
        title: "Epic Landscape",
        color1: "bg-sky-700",
        color2: "bg-cyan-700",
        color3: "bg-teal-700",
        images: ["/uploads/41.webp", "/uploads/42.webp", "/uploads/43.webp"],
    },
    {
        title: "Wax Stamp",
        color1: "bg-pink-500",
        color2: "bg-rose-500",
        color3: "bg-red-500",
        images: ["/uploads/51.webp", "/uploads/52.webp", "/uploads/53.webp"],
    },
    {
        title: "Organic Essentials",
        color1: "bg-green-700",
        color2: "bg-emerald-600",
        color3: "bg-lime-600",
        images: ["/uploads/61.webp", "/uploads/62.webp", "/uploads/63.webp"],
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
                className={`relative w-full max-w-3xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                    }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {aesthetics.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => onSelectAesthetic?.(item.title)}
                            className="group flex flex-col items-start text-left bg-[#f4f4f5] border border-[#e5e5e5] rounded-xl overflow-hidden hover:border-[#d4d4d4] transition-all"
                        >
                            <div className="w-full aspect-[4/3] p-1.5 bg-white grid grid-cols-3 gap-1.5 border-b border-[#e5e5e5]">
                                <div className="relative col-span-2 h-full rounded-lg overflow-hidden bg-neutral-100">
                                    {(item as any).images ? (
                                        <Image
                                            src={(item as any).images[0]}
                                            alt={`${item.title} preview 1`}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className={`w-full h-full ${item.color1} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                    )}
                                </div>
                                <div className="col-span-1 flex flex-col gap-1.5 h-full">
                                    <div className="relative flex-1 rounded-lg overflow-hidden bg-neutral-100">
                                        {(item as any).images ? (
                                            <Image
                                                src={(item as any).images[1]}
                                                alt={`${item.title} preview 2`}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className={`w-full h-full ${item.color2} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                        )}
                                    </div>
                                    <div className="relative flex-1 rounded-lg overflow-hidden bg-neutral-100">
                                        {(item as any).images ? (
                                            <Image
                                                src={(item as any).images[2]}
                                                alt={`${item.title} preview 3`}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className={`w-full h-full ${item.color3} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="w-full p-3 relative h-11 flex items-center">
                                <span className="font-archivo text-sm font-medium text-[#111] group-hover:opacity-0 transition-opacity duration-200 absolute left-3">
                                    {item.title}
                                </span>
                                <span className="font-archivo text-sm font-medium text-[#C68E17] opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-3 flex items-center gap-2">
                                    Click to generate <span className="text-lg leading-none">→</span>
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
