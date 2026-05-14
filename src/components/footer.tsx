"use client";

import Link from "next/link";
import { DotPattern } from "../app/dotpattern";

interface FooterProps {
    onTermsClick: () => void;
    onPrivacyClick: () => void;
}

export default function Footer({ onTermsClick, onPrivacyClick }: FooterProps) {
    return (
        <footer className="font-archivo relative z-[100] flex flex-col gap-10 py-10 px-5 md:px-10 lg:px-20 bg-[#030303] border-t border-white/15">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
                {/* Left: Original Terms & Privacy */}
                <div className="flex flex-col gap-4">
                    <div className="font-archivo flex items-center gap-4 text-white/50">
                        <button
                            type="button"
                            onClick={onTermsClick}
                            className="text-white/60 hover:text-white transition-colors cursor-pointer"
                        >
                            Terms
                        </button>
                        <button
                            type="button"
                            onClick={onPrivacyClick}
                            className="text-white/60 hover:text-white transition-colors cursor-pointer"
                        >
                            Privacy
                        </button>
                    </div>
                    <p className="text-white/60 text-[12px] font-medium">
                        © 2026 Ore. All rights reserved.
                    </p>
                </div>

                {/* Center: New Columns (Explore, Compare, Resources) */}
                <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8">
                    {/* Explore */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/50 text-[11px] font-medium tracking-[0.1em] uppercase">Explore</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/#features" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Features
                            </Link>
                            <Link href="/#pricing" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Pricing
                            </Link>
                            <Link href="/#teams" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Teams
                            </Link>
                            <Link href="/#faq" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                FAQ
                            </Link>
                        </nav>
                    </div>

                    {/* Compare */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/50 text-[11px] font-medium tracking-[0.1em] uppercase">Compare</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/vs/canva" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Ore vs Canva
                            </Link>
                            <Link href="/vs/flair" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Ore vs Flair.ai
                            </Link>
                            <Link href="/vs/bloom" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Ore vs Bloom AI
                            </Link>
                        </nav>
                    </div>

                    {/* Resources */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/50 text-[11px] font-medium tracking-[0.1em] uppercase">Resources</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/usecases/social-media" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Social Media
                            </Link>
                            <Link href="/usecases/ai-ads" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                AI Ads
                            </Link>
                            <Link href="/usecases/brand-videos" className="text-white/60! hover:text-white! transition-colors text-[14px] font-medium w-fit">
                                Brand Videos
                            </Link>
                        </nav>
                    </div>
                </div>

                {/* Right: Original Social Links */}
                <div className="flex items-center gap-8 shrink-0 text-white !opacity-100">
                    <Link href="https://x.com/SandeepanNandi" className="text-white/60! hover:text-[#fff]! transition-colors !opacity-100">
                        <XIcon />
                    </Link>
                    <Link href="https://www.instagram.com/tryore.ai" className="text-white/60! hover:text-[#fff]! transition-colors !opacity-100">
                        <InstagramIcon />
                    </Link>
                    <Link href="https://discord.gg/MdKNgxwMHg" className="text-white/60! hover:text-[#fff]! transition-colors !opacity-100">
                        <DiscordIcon />
                    </Link>
                </div>
            </div>

            <div className="flex items-center md:items-start justify-center gap-0 md:gap-10 mt-22">
                {/* Brand Logo (Left) */}
                <div className="hidden md:block relative h-20 w-20 md:h-34 md:w-34 shrink-0 mb-0">
                    <DotPattern
                        width={6}
                        height={6}
                        cx={2}
                        cy={2}
                        cr={1.8}
                        className="fill-white/90"
                        style={{
                            maskImage: "url(/icon.png)",
                            WebkitMaskImage: "url(/icon.png)",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat"
                        }}
                    />
                </div>

                {/* Dotted "Ore" Text (Right) - Using Doto font mask */}
                <div className="relative h-24 w-[380px] md:h-44 md:w-[380px] shrink-0">
                    <DotPattern
                        width={6}
                        height={6}
                        cx={2}
                        cy={2}
                        cr={1.8}
                        className="fill-white"
                        maskContent={
                            <text
                                x="50%"
                                y="50%"
                                dominantBaseline="middle"
                                textAnchor="middle"
                                fontSize="200"
                                fontWeight="900"
                                className="font-doto"
                                style={{ fontVariationSettings: '"ROND" 100, "RNDS" 100' }}
                            >
                                Ore
                            </text>
                        }
                    />
                </div>
            </div>
        </footer>
    );
}

function XIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
            <path fill="currentColor" d="M17.53 3.47h3.02l-6.6 7.54 7.77 9.52H16.3l-4.85-6.09-5.56 6.09H2.87l7.06-7.73L2.5 3.47h5.66l4.38 5.54 5-5.54Zm-1.06 16.4h1.67L7.65 5.47H5.86l10.61 14.4Z" />
        </svg>
    );
}

function DiscordIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 71 55" className="h-5 w-5">
            <path fill="currentColor" d="M60.1 4.7A58.7 58.7 0 0 0 45.5.8c-.4.8-.8 1.8-1.2 2.7a56.5 56.5 0 0 0-17.6 0A25 25 0 0 0 25.5.8 58.5 58.5 0 0 0 11 4.8C1.6 18.4-.2 31.7.6 44.8c5.3 3.9 10.4 6.2 15.5 7.7 1.2-1.7 2.3-3.4 3.2-5.3-1.8-.7-3.6-1.6-5.3-2.7a43 43 0 0 0 3-1.4c10 4.6 20.8 4.6 30.7 0 1 .5 2 1 3 1.4a34 34 0 0 1-5.4 2.7c.9 1.9 2 3.6 3.2 5.3 5-1.5 10.2-3.8 15.5-7.7.9-14.7-2.5-27.8-8.9-40Zm-36.6 32c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Zm23 0c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
            <path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5m0 2a3 3 0 1 0 3 3 3 3 0 0 0-3-3" />
        </svg>
    );
}
