"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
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
        desc: "Why hard-coded identity beats generic templates."
    },
    { 
        label: "Ore vs Flair.ai", 
        href: "/vs/flair", 
        desc: "Deep identity mining vs manual scene building."
    },
    { 
        label: "Ore vs Bloom AI", 
        href: "/vs/bloom", 
        desc: "Enterprise-grade brand DNA vs generic AI visuals."
    },
    { 
        label: "Ore vs Midjourney", 
        href: "/vs/midjourney", 
        desc: "Brand identity automation vs random artistic seeds."
    },
];

const resourceItems = [
    { 
        label: "Social Media", 
        href: "/usecases/social-media", 
        desc: "Generate high-conversion Instagram and LinkedIn posts."
    },
    { 
        label: "AI Ads", 
        href: "/usecases/ai-ads", 
        desc: "Build production-ready Meta and Google ads in seconds."
    },
    { 
        label: "Brand Videos", 
        href: "/usecases/brand-videos", 
        desc: "Construct cinematic brand motion assets automatically."
    },
    { 
        label: "Web Design", 
        href: "/usecases/web-design", 
        desc: "Design responsive, high-performance landing pages instantly."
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
        <header className="fixed top-0 left-0 z-[500] w-full flex items-center justify-center bg-transparent transition-all duration-300 pointer-events-none">
            <div className="flex items-center justify-between w-full backdrop-blur-lg bg-white/70 px-6 py-4 pointer-events-auto">
                {/* Left: Brand Logo */}
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-1">
                        <Image
                            src="/icon2.webp"
                            alt="Ore logo"
                            width={28}
                            height={28}
                            priority
                        />
                        <span className="font-archivo text-xl font-medium text-[#000]">
                            Ore
                        </span>
                    </Link>
                </div>

                {/* Center: Navigation */}
                <nav className="hidden lg:flex font-archivo items-center gap-8 text-sm font-medium text-[#000]">
                    <Link href="/#features" className="text-[#000] cursor-pointer hover:text-black/60! transition-colors duration-300">
                        Features
                    </Link>
                    <Link href="/#faq" className="text-[#000] cursor-pointer hover:text-black/60! transition-colors duration-300">
                        FAQ
                    </Link>
                    <Link href="/#pricing" className="text-[#000] cursor-pointer hover:text-black/60! transition-colors duration-300">
                        Pricing
                    </Link>
                    <Link href="/#teams" className="text-[#000] cursor-pointer hover:text-black/60! transition-colors duration-300">
                        Teams
                    </Link>
                    
                    {/* Compare Dropdown */}
                    <div 
                        className="relative py-2" 
                        onMouseEnter={() => setIsCompareHovered(true)}
                        onMouseLeave={() => setIsCompareHovered(false)}
                    >
                        <button
                            type="button"
                            className="text-[#000] cursor-pointer flex items-center gap-1.5 hover:text-black/60! transition-colors duration-300"
                        >
                            Compare
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isCompareHovered ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                            {isCompareHovered && (
                                <motion.div
                                    initial={{ opacity: 0, y: -2 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -2 }}
                                    transition={{ duration: 0.15, ease: "easeOut" }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[320px] rounded-xl backdrop-blur-xl bg-white border border-black/10 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.1)] z-[110] overflow-hidden pointer-events-auto"
                                >
                                    <div className="grid grid-cols-1 gap-0.5">
                                        {compareItems.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-all text-left group"
                                            >
                                                <span className="font-archivo text-[13px] font-semibold text-black">
                                                    {item.label}
                                                </span>
                                                <span className="font-archivo text-[11px] text-black/40 leading-tight">
                                                    {item.desc}
                                                </span>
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
                            className="text-[#000] cursor-pointer flex items-center gap-1.5 hover:text-black/60 transition-colors duration-300"
                        >
                            Resources
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isResourcesHovered ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                            {isResourcesHovered && (
                                <motion.div
                                    initial={{ opacity: 0, y: -2 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -2 }}
                                    transition={{ duration: 0.15, ease: "easeOut" }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[320px] rounded-xl backdrop-blur-xl bg-white border border-black/10 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.1)] z-[110] overflow-hidden pointer-events-auto"
                                >
                                    <div className="grid grid-cols-1 gap-0.5">
                                        {resourceItems.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-all text-left group"
                                            >
                                                <span className="font-archivo text-[13px] font-semibold text-black">
                                                    {item.label}
                                                </span>
                                                <span className="font-archivo text-[11px] text-black/40 leading-tight">
                                                    {item.desc}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </nav>

                {/* Right: Auth Action & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <div className="hidden lg:flex items-center gap-4">
                        {isAuthed ? (
                            <Link
                                href="/brand"
                                className="font-archivo rounded-lg cursor-pointer bg-[#C68E17] px-5 py-2 text-sm font-semibold text-white! hover:bg-[#b07d14] transition-all duration-300"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <button
                                type="button"
                                onClick={onSignInClick}
                                className="font-archivo rounded-lg cursor-pointer bg-[#C68E17] px-5 py-2 text-sm font-semibold text-white! hover:bg-[#b07d14] transition-all duration-300"
                            >
                                Start Creating
                            </button>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <div className="lg:hidden">
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="flex items-center justify-center text-black hover:text-black/60 transition-colors"
                        >
                            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 backdrop-blur-2xl bg-white/95 z-[200] lg:hidden pointer-events-auto overflow-y-auto"
                    >
                        <div className="flex flex-col h-full px-6 py-4">
                            {/* Menu Header */}
                            <div className="flex items-center justify-between mb-8">
                                <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-1">
                                    <Image
                                        src="/icon2.webp"
                                        alt="Ore logo"
                                        width={28}
                                        height={28}
                                    />
                                    <span className="font-archivo text-xl font-medium text-black">
                                        Ore
                                    </span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center justify-center text-black"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Menu Links */}
                            <div className="flex flex-col gap-1">
                                
                                
                                <Link 
                                    href="/#features" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-black py-4 border-b border-black/10"
                                >
                                    Features
                                </Link>

                                <Link 
                                    href="/#faq" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-black py-4 border-b border-black/10"
                                >
                                    FAQ
                                </Link>

                                <Link 
                                    href="/#pricing" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-black py-4 border-b border-black/10"
                                >
                                    Pricing
                                </Link>

                                <Link 
                                    href="/#teams" 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className="font-archivo text-md font-medium text-black py-4 border-b border-black/10"
                                >
                                    Teams
                                </Link>

                                {/* Accordion: Compare */}
                                <div className="flex flex-col border-b border-black/10">
                                    <button 
                                        type="button"
                                        onClick={() => setIsMobileCompareOpen(!isMobileCompareOpen)}
                                        className="flex items-center justify-between font-archivo text-md font-medium text-black py-4 text-left"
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
                                                        className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-all text-left"
                                                    >
                                                        <span className="font-archivo text-sm font-semibold text-black">
                                                            {item.label}
                                                        </span>
                                                        <span className="font-archivo text-[12px] text-black/50 leading-tight">
                                                            {item.desc}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Accordion: Resources */}
                                <div className="flex flex-col border-b border-black/10">
                                    <button 
                                        type="button"
                                        onClick={() => setIsMobileResourcesOpen(!isMobileResourcesOpen)}
                                        className="flex items-center justify-between font-archivo text-md font-medium text-black py-4 text-left"
                                    >
                                        Resources
                                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isMobileResourcesOpen ? "rotate-180" : ""}`} />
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
                                                        className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-all text-left"
                                                    >
                                                        <span className="font-archivo text-sm font-semibold text-black">
                                                            {item.label}
                                                        </span>
                                                        <span className="font-archivo text-[12px] text-black/50 leading-tight">
                                                            {item.desc}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Menu Footer Buttons */}
                            <div className="mt-auto pt-8 pb-8 flex flex-col gap-4">
                                {isAuthed ? (
                                    <Link
                                        href="/brand"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="font-archivo w-full text-center rounded-lg bg-[#C68E17] text-white! py-3 font-semibold hover:bg-[#b07d14] transition-all shadow-[0_0_20px_rgba(198,142,23,0.1)]"
                                    >
                                        Go to Dashboard
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            onSignInClick();
                                        }}
                                        className="font-archivo w-full text-center rounded-lg bg-[#C68E17] text-white! py-3 font-semibold hover:bg-[#b07d14] transition-all shadow-[0_0_20px_rgba(198,142,23,0.1)]"
                                    >
                                        Start Creating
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
