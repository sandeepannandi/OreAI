"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

type AdLibraryModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAd?: (prompt: string, imageUrl: string) => void;
    brandName?: string;
};

type CategoryInfo = {
    label: string;
    prompt: string;
    images: string[];
};

type AdLibraryData = {
    mainCategories: string[];
    moreCategories: string[];
    categoriesData: Record<string, CategoryInfo>;
};

type MixedImage = {
    name: string;
    category: string;
};

export default function AdLibraryModal({ open, onClose, onSelectAd, brandName }: AdLibraryModalProps) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [data, setData] = useState<AdLibraryData | null>(null);
    const [allMixedImages, setAllMixedImages] = useState<MixedImage[]>([]);

    useEffect(() => {
        if (open && !data) {
            import("@/data/ad-library.json").then((module) => {
                const adData = module.default as AdLibraryData;
                setData(adData);

                // Compute mixed images once
                const mixed = Object.entries(adData.categoriesData).flatMap(([key, cat]) => 
                    cat.images.map(img => ({ name: img, category: key }))
                ).sort(() => 0.5 - Math.random());
                
                setAllMixedImages(mixed);
            });
        }
    }, [open, data]);

    const getPrompt = (categoryLabel: string, categoryKey?: string) => {
        if (!data) return "";
        
        let base = "";
        if (categoryKey && data.categoriesData[categoryKey]) {
            base = data.categoriesData[categoryKey].prompt;
        } else {
            // Fallback for "All" or if key not provided
            const found = Object.values(data.categoriesData).find(c => c.label === categoryLabel);
            base = found ? found.prompt : `A premium ${categoryLabel} advertisement featuring clean UI elements and bold typography.`;
        }

        const name = brandName || "my brand";
        return `${base} but using the brand details and aesthetic of ${name}.`;
    };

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
                className={`relative w-full max-h-[90vh] max-w-6xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 overflow-y-auto scroll-hidden ${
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

                {!data ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                    </div>
                ) : (
                    <>
                        {/* Toolbar */}
                        <div className="flex items-center w-full justify-left gap-4 mb-8">
                            {data.mainCategories.map((cat) => (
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
                                            activeCategory === cat || (cat === "More" && data.moreCategories.includes(activeCategory))
                                                ? "bg-gray-200 text-black font-normal"
                                                : "text-gray-500 hover:text-black hover:bg-gray-50"
                                        }`}
                                    >
                                        {cat === "More" && data.moreCategories.includes(activeCategory) ? activeCategory : cat}
                                        {cat === "More" && <ChevronDown className="w-3.5 h-3.5 ml-0.5" />}
                                    </button>

                                    {cat === "More" && isMoreOpen && (
                                        <>
                                            <div 
                                                className="fixed inset-0 z-40" 
                                                onClick={() => setIsMoreOpen(false)}
                                            />
                                            <div className="absolute top-full right-0 mt-2 w-42 bg-[#f5f5f5] rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.2)] border border-[#e5e5e5] z-50 overflow-hidden py-1 px-1 flex flex-col max-h-[220px] overflow-y-auto scroll-hidden">
                                                {data.moreCategories.map((moreCat) => (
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
                        </div>

                        {/* Grid Content */}
                        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3">
                            {activeCategory === "All" ? (
                                allMixedImages.map((img, index) => (
                                    <div 
                                        key={`all-${index}`}
                                        onClick={() => onSelectAd?.(getPrompt(data.categoriesData[img.category].label, img.category), `/uploads/${img.category}/${img.name}`)}
                                        className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm cursor-pointer"
                                    >
                                        <Image 
                                            src={`/uploads/${img.category}/${img.name}`} 
                                            alt={`${img.category} Ad ${index}`} 
                                            width={500}
                                            height={500}
                                            className="w-full h-auto object-cover"
                                        />
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                                Recreate Ad
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                Object.entries(data.categoriesData).map(([key, catInfo]) => (
                                    activeCategory === catInfo.label && catInfo.images.map((imgName, index) => (
                                        <div 
                                            key={`${key}-${index}`}
                                            onClick={() => onSelectAd?.(getPrompt(catInfo.label, key), `/uploads/${key}/${imgName}`)}
                                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm cursor-pointer"
                                        >
                                            <Image 
                                                src={`/uploads/${key}/${imgName}`} 
                                                alt={`${catInfo.label} Ad ${index}`} 
                                                width={500}
                                                height={500}
                                                className="w-full h-auto object-cover"
                                            />
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                                    Recreate Ad
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ))
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
