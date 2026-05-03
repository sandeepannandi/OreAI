"use client";

import { useState } from "react";
import { X, Search, ChevronDown, MessageSquare } from "lucide-react";
import Image from "next/image";

type AdLibraryModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAd?: (prompt: string) => void;
};

const adTemplates = [
    {
        title: "Q1 got you feeling stuck?",
        brand: "HubSpot",
        category: "Software",
        theme: "Dark Green Minimal",
        prompt: "A modern software advertisement with a dark green background (#0B3A32). Bold, clean white serif typography reading 'Q1 got you feeling stuck?'. A bright orange prominent call-to-action button saying 'Download Now' at the bottom left. Minimalist, professional, B2B aesthetic.",
        gradient: "bg-gradient-to-br from-[#0B3A32] to-[#0A2E28]",
        textPrimary: "text-white",
        tag: "B2B Marketing"
    },
    {
        title: "Complete Course For Work",
        brand: "Udemy",
        category: "Education",
        theme: "Corporate Blue Gradient",
        prompt: "An educational platform advertisement featuring a sleek corporate aesthetic. Top half is clean white with bold black serif headline. Bottom half features a surreal, luminous 3D glass icon floating over a stylized horizon with a subtle blue and cyan gradient sky. 'Start Course' button in stark black.",
        gradient: "bg-gradient-to-b from-white to-[#0c5989]",
        textPrimary: "text-black",
        tag: "E-Learning"
    },
    {
        title: "Organize Everything.",
        brand: "Notion",
        category: "Software",
        theme: "Bold Yellow",
        prompt: "A striking, highly legible software ad with a solid vibrant yellow background. The central focal point is a bold, heavyweight sans-serif typography stating 'Organize Everything.' accompanied by a simple, recognizable 3D cube logo at the top. The design feels friendly, structured, and modern.",
        gradient: "bg-[#F7B91B]",
        textPrimary: "text-black",
        tag: "Productivity"
    },
    {
        title: "Experience Reality.",
        brand: "Oculus",
        category: "Electronics",
        theme: "Neon Metaverse",
        prompt: "A futuristic electronics advertisement. A dark, moody background featuring horizontal, glowing neon scanlines in vibrant magenta and toxic green. A sleek white 3D geometric logo sits dead center. The aesthetic is extremely cyber, immersive, and high-tech.",
        gradient: "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900 via-black to-black",
        textPrimary: "text-white",
        tag: "Hardware"
    },
    {
        title: "Just Move.",
        brand: "Nike",
        category: "Apparel",
        theme: "High Contrast Grayscale",
        prompt: "A gritty, high-contrast black and white athletic wear advertisement. Extreme light and shadow emphasizing motion. A bold, capitalized sans-serif phrase dominates the composition. Raw, intense, and motivational aesthetic with subtle film grain.",
        gradient: "bg-neutral-900",
        textPrimary: "text-white",
        tag: "Sports"
    },
    {
        title: "Taste the Future.",
        brand: "Oatly",
        category: "F&B",
        theme: "Quirky Typographic",
        prompt: "A playful food & beverage ad featuring a muted pastel background (soft pink or oat color). The entire ad is driven by offbeat, chunky, hand-drawn typography that looks slightly imperfect and organic. The design is approachable, sustainable, and distinctly un-corporate.",
        gradient: "bg-[#F3E5D8]",
        textPrimary: "text-[#3D3B39]",
        tag: "Consumer Goods"
    }
];

const categories = ["All", "Software", "Electronics", "Education", "Automotive", "More"];

const moreCategories = [
    "Beauty", "Beverage", "Construction", "Fashion", "Finance", 
    "Fitness", "Food", "Furnishing", "Healthcare", "Hospitality", 
    "Human Resources", "Media", "Real Estate", "Travel", "Wellness"
];

export default function AdLibraryModal({ open, onClose, onSelectAd }: AdLibraryModalProps) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [isMoreOpen, setIsMoreOpen] = useState(false);

    const filteredAds = activeCategory === "All" 
        ? adTemplates 
        : adTemplates.filter(ad => ad.category === activeCategory);

    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-all duration-300 ${
                open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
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
                className={`relative w-full max-w-5xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${
                    open ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-playfair text-2xl font-semibold text-black">
                                Ad Library
                            </h2>
                        </div>
                        <p className="font-archivo text-sm text-[#888]">
                            Browse ads from top brands and recreate them for your own
                        </p>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center w-full justify-between mb-8">
                        {categories.map((cat) => (
                            <div key={cat} className="relative">
                                <button
                                    onClick={() => {
                                        if (cat === "More") {
                                            setIsMoreOpen(!isMoreOpen);
                                        } else {
                                            setActiveCategory(cat);
                                            setIsMoreOpen(false);
                                        }
                                    }}
                                    className={`px-4 py-1.5 rounded-lg text-sm font-archivo transition-colors flex items-center gap-1 ${
                                        activeCategory === cat || (cat === "More" && moreCategories.includes(activeCategory))
                                            ? "bg-gray-200 text-black font-normal"
                                            : "text-gray-500 hover:text-black hover:bg-gray-50"
                                    }`}
                                >
                                    {cat === "More" && moreCategories.includes(activeCategory) ? activeCategory : cat}
                                    {cat === "More" && <ChevronDown className="w-3.5 h-3.5 ml-0.5" />}
                                </button>
                                
                                {cat === "More" && isMoreOpen && (
                                    <>
                                        <div 
                                            className="fixed inset-0 z-40" 
                                            onClick={() => setIsMoreOpen(false)}
                                        />
                                        <div className="absolute top-full right-0 mt-2 w-42 bg-[#f5f5f5] rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.2)] border border-[#e5e5e5] z-50 overflow-hidden py-1 px-1 flex flex-col max-h-[220px] overflow-y-auto scroll-hidden">
                                            {moreCategories.map((moreCat) => (
                                                <button
                                                    key={moreCat}
                                                    onClick={() => {
                                                        setActiveCategory(moreCat);
                                                        setIsMoreOpen(false);
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm font-archivo text-[#333] hover:bg-[#e5e5e5] rounded-lg transition-colors"
                                                >
                                                    {moreCat}
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}

                    <div className="relative w-84">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text"
                            placeholder="Search ads..."
                            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-200 text-sm font-archivo text-black focus:outline-none focus:ring-2 focus:ring-black/5"
                        />
                    </div>
                </div>

                {/* Grid Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredAds.map((ad, index) => (
                            <div 
                                key={index}
                                onClick={() => onSelectAd?.(ad.prompt)}
                                className="group relative rounded-xl border border-gray-200 bg-white overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-80"
                            >
                                {/* Mock Ad Visuals */}
                                <div className={`w-full h-full p-6 flex flex-col justify-between ${ad.gradient}`}>
                                    <div className="flex justify-between items-start">
                                        <div className={`font-bold tracking-tight text-sm ${ad.textPrimary} opacity-90`}>
                                            {ad.brand}
                                        </div>
                                    </div>
                                    
                                    <div className={`space-y-3 ${ad.textPrimary}`}>
                                        <h3 className="font-playfair text-2xl font-bold leading-tight">
                                            {ad.title}
                                        </h3>
                                        <p className="text-sm font-archivo opacity-80 max-w-[85%] leading-snug truncate">
                                            Unlock your next win with AI.
                                        </p>
                                        <div className="pt-2">
                                            <button className="px-4 py-2 bg-white/20 backdrop-blur-md rounded border border-white/20 text-xs font-bold uppercase tracking-wider backdrop-saturate-150">
                                                Recreate Ad
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Overlay gradient on hover */}
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        ))}
                    </div>
            </div>
        </div>
    );

}
