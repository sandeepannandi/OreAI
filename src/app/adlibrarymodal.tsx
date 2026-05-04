"use client";

import { useState } from "react";
import { X, Search, ChevronDown, MessageSquare } from "lucide-react";
import Image from "next/image";

type AdLibraryModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAd?: (prompt: string, imageUrl: string) => void;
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

const softwareImages = [
    "1090568379669744.webp", "1139969374948349.webp", "1177805687329611.webp", 
    "1192732289599437.webp", "1199322725584925.webp", "1210462827456135.webp", 
    "1212990004235633.webp", "1213125340311041.webp", "1214048967170029.webp", 
    "1226956572750524.webp", "1232685005245204.webp", "1238141341576372.webp", 
    "1255171189847774.webp", "1288685606512798.webp", "1290154196287831.webp", 
    "1291913836080724.webp", "1355066069321305.webp", "1367040378557999.webp", 
    "1367924024642616.webp", "1391829009260208.webp", "1394863962319330.webp", 
    "1400893544849336.webp", "1405405221129825.webp", "1407977597732408.webp", 
    "1413754367167994.webp", "1415303853393379.webp", "1420546359772408.webp", 
    "1433112168472447.webp", "1435907037989395.webp", "1437143644727571.webp", 
    "1460489198864986.webp", "1491320529314111.webp", "1492223262320541.webp", 
    "1501438257777186.webp", "1508504967085204.webp", "1600297507882819.webp", 
    "1604059950725183.webp", "1604278130572432.webp", "1606581870470482.webp", 
    "1607775620349697.webp", "1635653057877932.webp", "1760707828220683.webp", 
    "1788581875170245.webp", "1896494251292792.webp", "1906726983537035.webp", 
    "1912681429285782.webp", "1968344717434245.webp", "1971765496715264.webp", 
    "1979421239626688.webp", "1980338872915836.webp", "1984336922153833.webp", 
    "1990178465184358.webp", "2007420656349244.webp", "2013513186715819.webp", 
    "2066736657444731.webp", "2287268625087598.webp", "2304413413297362.webp", 
    "2446936812376164.webp", "26026916316941424.webp", "2675530662805125.webp", 
    "2716936388665806.webp", "3450089245140437.webp", "3477806752374974.webp", 
    "3712753529032800.webp", "4093736134096401.webp", "4260148507632928.webp", 
    "4324275227784730.webp", "679095531933770.webp", "751646048017533.webp", 
    "768865049621621.webp", "770594739186368.webp", "773960711663494.webp", 
    "808757371549581.webp", "831840656608835.webp", "842062938849494.webp", 
    "847213408285760.webp", "848106851423586.webp", "872866432012637.webp", 
    "882401134194915.webp", "887695774096149.webp", "889485387245887.webp", 
    "892415089835921.webp", "893459706717119.webp", "902570466019595.webp", 
    "903098249105808.webp", "904412475544188.webp", "908625365435301.webp", 
    "916087651314043.webp", "933367185899458.webp", "934343539353146.webp", 
    "934848459039129.webp", "937112052589820.webp", "945932165072568.webp", 
    "951068680698804.webp", "987543250886172.webp"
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
                className={`relative w-full max-h-[90vh] max-w-6xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${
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
                <div className="flex items-center w-full justify-left gap-4 mb-8">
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

                    
                </div>

                {/* Grid Content */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3">
                    {/* Software Images (Real Uploads) */}
                    {(activeCategory === "All" || activeCategory === "Software") && softwareImages.map((imgName, index) => (
                        <div 
                            key={`soft-${index}`}
                            onClick={() => onSelectAd?.("A premium B2B software advertisement featuring clean UI elements and bold typography.", `/uploads/software/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/software/${imgName}`} 
                                alt={`Software Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}


                </div>
            </div>
        </div>
    );

}
