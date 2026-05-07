"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Images, Zap, Video, Layout, Camera, Sparkles, FileSpreadsheet, GalleryHorizontalEnd, Flame, Rose, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
    isAuthed: boolean;
    isResourcesOpen: boolean;
    setIsResourcesOpen: (open: boolean) => void;
    onSignInClick: () => void;
}

const compareItems = [
    { 
        label: "Ore vs Canva", 
        href: "/vs/canva", 
        desc: "Why hard-coded identity beats generic templates.",
        icon: GalleryHorizontalEnd,
        color: "bg-white/10 text-white/90 border-white/10"
    },
    { 
        label: "Ore vs Flair.ai", 
        href: "/vs/flair", 
        desc: "Deep identity mining vs manual scene building.",
        icon: Flame,
        color: "bg-white/10 text-white/90 border-white/10"
    },
    { 
        label: "Ore vs Bloom AI", 
        href: "/vs/bloom", 
        desc: "Enterprise-grade brand DNA vs generic AI visuals.",
        icon: Rose,
        color: "bg-white/10 text-white/90 border-white/10"
    },
];

const resourceItems = [
    { 
        label: "Social Media", 
        href: "/usecases/social-media", 
        desc: "Generate high-conversion Instagram and LinkedIn posts.",
        icon: Images,
        color: "bg-white/10 text-white/90 border-white/10"
    },
    { 
        label: "AI Ads", 
        href: "/usecases/ai-ads", 
        desc: "Build production-ready Meta and Google ads in seconds.",
        icon: FileSpreadsheet,
        color: "bg-white/10 text-white/90 border-white/10"
    },
    { 
        label: "Brand Videos", 
        href: "/usecases/brand-videos", 
        desc: "Construct cinematic brand motion assets automatically.",
        icon: Video,
        color: "bg-white/10 text-white/90 border-white/10"
    },
];

export default function Navbar({ isAuthed, isResourcesOpen, setIsResourcesOpen, onSignInClick }: NavbarProps) {
    const [isCompareHovered, setIsCompareHovered] = useState(false);
    const [isResourcesHovered, setIsResourcesHovered] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileCompareOpen, setIsMobileCompareOpen] = useState(false);
    const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
            setIsMobileCompareOpen(false);
            setIsMobileResourcesOpen(false);
        }
    }, [isMenuOpen]);

    return (
        <header className="fixed top-0 left-0 z-[100] w-full flex items-center justify-between px-5 py-4 md:px-10 lg:px-6 bg-transparent transition-all duration-300 pointer-events-none">
            {/* Left: Brand Logo Block */}
            <div className="flex items-center gap-3 backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                <Link href="/" className="flex items-center gap-3">
                    <Image
                        src="/icon.png"
                        alt="Ore logo"
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-md"
                        priority
                    />
                    <span className="font-archivo text-lg font-semibold text-[#fff]">
                        Ore
                    </span>
                </Link>
            </div>

            {/* Center: Navigation Block */}
            <nav className="hidden lg:flex font-archivo items-center gap-8 text-sm font-medium text-[#fff] backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-8 py-2 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                <Link href="/#features" className="text-[#fff] cursor-pointer hover:text-white/70! transition-colors duration-300">
                    Features
                </Link>
                <Link href="/#faq" className="text-[#fff] cursor-pointer hover:text-white/70! transition-colors duration-300">
                    FAQ
                </Link>
                <Link href="/#pricing" className="text-[#fff] cursor-pointer hover:text-white/70! transition-colors duration-300">
                    Pricing
                </Link>
                
                {/* Compare Dropdown */}
                <div 
                    className="relative py-2" 
                    onMouseEnter={() => setIsCompareHovered(true)}
                    onMouseLeave={() => setIsCompareHovered(false)}
                >
                    <button
                        type="button"
                        className="text-[#fff] cursor-pointer flex items-center gap-1.5 hover:text-white/70 transition-colors duration-300"
                    >
                        Compare
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isCompareHovered ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                        {isCompareHovered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[420px] rounded-xl backdrop-saturate-150 backdrop-blur-lg bg-black border border-white/10 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] z-[110] overflow-hidden pointer-events-auto"
                            >
                                <div className="grid grid-cols-1 gap-1">
                                    {compareItems.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-all text-left group"
                                        >
                                            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border ${item.color}`}>
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-archivo text-sm font-semibold text-white group-hover:text-white transition-colors">
                                                    {item.label}
                                                </span>
                                                <span className="font-archivo text-[12px] text-white/40 leading-tight mt-0.5">
                                                    {item.desc}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Resources Dropdown */}
                <div 
                    className="relative py-2"
                    onMouseEnter={() => setIsResourcesHovered(true)}
                    onMouseLeave={() => setIsResourcesHovered(false)}
                >
                    <button
                        type="button"
                        className="text-[#fff] cursor-pointer flex items-center gap-1.5 hover:text-white/70 transition-colors duration-300"
                    >
                        Resources
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isResourcesHovered ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                        {isResourcesHovered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[420px] rounded-xl backdrop-saturate-150 backdrop-blur-lg bg-black border border-white/10 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] z-[110] overflow-hidden pointer-events-auto"
                            >
                                <div className="grid grid-cols-1 gap-1">
                                    {resourceItems.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-all text-left group"
                                        >
                                            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border ${item.color}`}>
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-archivo text-sm font-semibold text-white group-hover:text-white transition-colors">
                                                    {item.label}
                                                </span>
                                                <span className="font-archivo text-[12px] text-white/40 leading-tight mt-0.5">
                                                    {item.desc}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </nav>

            {/* Right: Auth Action Block */}
            <div className="hidden lg:flex items-center backdrop-blur-md bg-black/20 border border-white/10 rounded-full p-2 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                <Link
                    href="https://discord.gg/MdKNgxwMHg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-archivo px-4 py-2 text-sm font-semibold text-white! hover:text-white/70! transition-all duration-300"
                >
                    Contact Us
                </Link>
                {isAuthed ? (
                    <Link
                        href="/brand"
                        className="font-archivo rounded-full cursor-pointer bg-white/20 px-5 py-2 text-sm font-semibold text-[#fff]! hover:bg-white/15 transition-all duration-300"
                    >
                        Go to Brands
                    </Link>
                ) : (
                    <button
                        type="button"
                        onClick={onSignInClick}
                        className="font-archivo rounded-full cursor-pointer bg-white/20 px-5 py-2 text-sm font-semibold text-[#fff]! hover:bg-white/15 transition-all duration-300"
                    >
                        Log in
                    </button>
                )}
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center justify-center text-white hover:text-white/70 transition-colors"
                >
                    {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 backdrop-blur-2xl bg-black/95 z-[200] lg:hidden pointer-events-auto overflow-y-auto"
                    >
                        <div className="flex flex-col h-full px-6 py-4">
                            {/* Menu Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3 backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                                    <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                                        <Image
                                            src="/icon.png"
                                            alt="Ore logo"
                                            width={20}
                                            height={20}
                                            className="h-5 w-5 rounded-md"
                                        />
                                        <span className="font-archivo text-lg font-semibold text-white">
                                            Ore
                                        </span>
                                    </Link>
                                </div>
                                <div className="flex items-center backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                                    <button
                                        type="button"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center justify-center text-white"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Menu Links */}
                            <div className="flex flex-col gap-1">
                                
                                
                                <Link 
                                    href="/#features" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-white! py-4 border-b border-white/15"
                                >
                                    Features
                                </Link>

                                <Link 
                                    href="/#faq" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-white! py-4 border-b border-white/15"
                                >
                                    FAQ
                                </Link>

                                <Link 
                                    href="/#pricing" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-white! py-4 border-b border-white/15"
                                >
                                    Pricing
                                </Link>

                                {/* Accordion: Compare */}
                                <div className="flex flex-col border-b border-white/15">
                                    <button 
                                        type="button"
                                        onClick={() => setIsMobileCompareOpen(!isMobileCompareOpen)}
                                        className="flex items-center justify-between font-archivo text-md font-medium text-white py-4 text-left"
                                    >
                                        Compare
                                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isMobileCompareOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {isMobileCompareOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden flex flex-col gap-1 pb-4"
                                            >
                                                {compareItems.map((item) => (
                                                    <Link 
                                                        key={item.label} 
                                                        href={item.href} 
                                                        onClick={() => setIsMenuOpen(false)} 
                                                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all text-left group"
                                                    >
                                                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border ${item.color}`}>
                                                            <item.icon className="w-5 h-5" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-archivo text-sm font-semibold text-white! transition-colors">
                                                                {item.label}
                                                            </span>
                                                            <span className="font-archivo text-[12px] text-white/40! leading-tight mt-0.5">
                                                                {item.desc}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Accordion: Resources */}
                                <div className="flex flex-col border-b border-white/15">
                                    <button 
                                        type="button"
                                        onClick={() => setIsMobileResourcesOpen(!isMobileResourcesOpen)}
                                        className="flex items-center justify-between font-archivo text-md font-medium text-white py-4 text-left"
                                    >
                                        Resources
                                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isMobileResourcesOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {isMobileResourcesOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden flex flex-col gap-1 pb-4"
                                            >
                                                {resourceItems.map((item) => (
                                                    <Link 
                                                        key={item.label} 
                                                        href={item.href} 
                                                        onClick={() => setIsMenuOpen(false)} 
                                                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all text-left group"
                                                    >
                                                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border ${item.color}`}>
                                                            <item.icon className="w-5 h-5" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-archivo text-sm font-semibold text-white! transition-colors">
                                                                {item.label}
                                                            </span>
                                                            <span className="font-archivo text-[12px] text-white/40! leading-tight mt-0.5">
                                                                {item.desc}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Menu Footer Buttons */}
                            <div className="mt-auto pt-8 pb-8 flex flex-col gap-4">
                                <Link
                                    href="https://discord.gg/MdKNgxwMHg"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-archivo w-full text-center rounded-2xl bg-white/5 border border-white/10 text-white! py-3 font-semibold hover:bg-white/10 transition-all"
                                >
                                    Contact Us
                                </Link>
                                {isAuthed ? (
                                    <Link
                                        href="/brand"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="font-archivo w-full text-center rounded-2xl bg-[#C68E17] text-white! py-3 font-semibold hover:bg-[#C68E17]/90 transition-all shadow-[0_0_20px_rgba(198,142,23,0.3)]"
                                    >
                                        Go to Brands
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            onSignInClick();
                                        }}
                                        className="font-archivo w-full text-center rounded-xl bg-[#C68E17] text-white py-4 font-bold hover:bg-[#C68E17]/90 transition-all shadow-[0_0_20px_rgba(198,142,23,0.3)]"
                                    >
                                        Log in
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
