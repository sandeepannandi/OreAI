"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface NavbarProps {
    isAuthed: boolean;
    isResourcesOpen: boolean;
    setIsResourcesOpen: (open: boolean) => void;
    onSignInClick: () => void;
}

import { useEffect, useState } from "react";

export default function Navbar({ isAuthed, isResourcesOpen, setIsResourcesOpen, onSignInClick }: NavbarProps) {
    const [isCompareOpen, setIsCompareOpen] = useState(false);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const resourcesDropdown = document.getElementById("resources-dropdown");
            const compareDropdown = document.getElementById("compare-dropdown");
            
            if (resourcesDropdown && !resourcesDropdown.contains(event.target as Node)) {
                setIsResourcesOpen(false);
            }
            if (compareDropdown && !compareDropdown.contains(event.target as Node)) {
                setIsCompareOpen(false);
            }
        }
        if (isResourcesOpen || isCompareOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isResourcesOpen, isCompareOpen, setIsResourcesOpen]);

    return (
        <header className="sticky top-0 z-[100] w-full flex items-start justify-between px-5 py-4 md:px-10 lg:px-6 bg-transparent transition-all duration-300 pointer-events-none">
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

            {/* Right: Navigation Block */}
            <nav className="font-archivo flex items-center gap-6 text-sm font-medium text-[#fff] backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-3 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                <Link href="/#features" className="text-[#fff] cursor-pointer ml-4">
                    Features
                </Link>
                <Link href="/#faq" className="text-[#fff] cursor-pointer">
                    FAQ
                </Link>
                <Link href="/#pricing" className="text-[#fff] cursor-pointer">
                    Pricing
                </Link>
                <div className="relative" id="compare-dropdown">
                    <button
                        type="button"
                        onClick={() => {
                            setIsCompareOpen(!isCompareOpen);
                            setIsResourcesOpen(false);
                        }}
                        className="text-[#fff] cursor-pointer flex items-center gap-1.5 hover:text-white/80 transition-colors"
                    >
                        Compare
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isCompareOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isCompareOpen && (
                        <div
                            className="absolute top-full right-0 mt-2 w-46 rounded-xl bg-[#0a0a0a] border border-white/10 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[110] overflow-hidden"
                        >
                                <div className="flex flex-col">
                                    {[
                                        { label: "Ore vs Canva", href: "/vs/canva" },
                                        { label: "Ore vs Flair.ai", href: "/vs/flair" },
                                        { label: "Ore vs Bloom AI", href: "/vs/bloom" },
                                    ].map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-left group"
                                            onClick={() => setIsCompareOpen(false)}
                                        >
                                            <span className="font-archivo text-[13px] text-white/80 group-hover:text-white whitespace-nowrap">
                                                {item.label}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                        </div>
                    )}
                </div>
                <div className="relative" id="resources-dropdown">
                    <button
                        type="button"
                        onClick={() => {
                            setIsResourcesOpen(!isResourcesOpen);
                            setIsCompareOpen(false);
                        }}
                        className="text-[#fff] cursor-pointer flex items-center gap-1.5 hover:text-white/80 transition-colors"
                    >
                        Resources
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isResourcesOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isResourcesOpen && (
                        <div
                            className="absolute top-full right-0 mt-2 w-46 rounded-xl bg-[#0a0a0a] border border-white/10 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[110] overflow-hidden"
                        >
                                <div className="flex flex-col">
                                    {[
                                        { label: "Social Media Images", href: "/usecases/social-media" },
                                        { label: "AI Ads", href: "/usecases/ai-ads" },
                                        { label: "Brand Videos", href: "/usecases/brand-videos" },
                                    ].map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-left group"
                                            onClick={() => setIsResourcesOpen(false)}
                                        >
                                            <span className="font-archivo text-[13px] text-white/80 group-hover:text-white whitespace-nowrap">
                                                {item.label}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                        </div>
                    )}
                </div>
                {isAuthed ? (
                    <Link
                        href="/brand"
                        className="font-archivo rounded-full cursor-pointer bg-white/10 px-5 py-2 text-sm font-semibold text-[#fff]"
                    >
                        Go to Brands
                    </Link>
                ) : (
                    <button
                        type="button"
                        onClick={onSignInClick}
                        className="font-archivo rounded-full cursor-pointer bg-white/10 px-5 py-2 text-sm font-semibold text-[#fff]"
                    >
                        Log in
                    </button>
                )}
            </nav>
        </header>
    );
}
