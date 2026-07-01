"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Image from "next/image";

interface FooterProps {
    onTermsClick?: () => void;
    onPrivacyClick?: () => void;
}

function DotMatrix() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resize = () => {
            const container = canvas.parentElement;
            if (!container) return;
            const dpr = window.devicePixelRatio || 1;
            canvas.width = container.clientWidth * dpr;
            canvas.height = container.clientHeight * dpr;
            ctx.scale(dpr, dpr);
        };

        window.addEventListener("resize", resize);
        resize();

        // Optimized density and layout
        const dotsX = 80; 
        const dotsY = 20;

        const render = () => {
            time += 0.003; // Slightly slower for smoothness
            ctx.fillStyle = "#f9f9f9";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const w = canvas.width / (window.devicePixelRatio || 1);
            const h = canvas.height / (window.devicePixelRatio || 1);
            
            // Calculate step for perfectly equal spacing
            const stepX = w / (dotsX + 1);
            const stepY = h / (dotsY + 1);

            for (let i = 1; i <= dotsX; i++) {
                for (let j = 1; j <= dotsY; j++) {
                    const x = i * stepX;
                    const y = j * stepY;

                    // Smoother gradient-like wave pattern
                    const wave = Math.sin(i * 0.1 + time) * 0.5 + 
                                Math.sin(j * 0.2 + time * 0.8) * 0.5;
                    
                    const intensity = (wave + 1) / 2;
                    
                    // Palette: White, Gold, Gray, Black
                    let color;
                    if (intensity > 0.75) {
                        color = `rgba(0, 0, 0, 0.8)`; // Black highlights
                    } else if (intensity > 0.45) {
                        color = `rgba(255, 190, 50, 0.7)`; // Gold
                    } else if (intensity > 0.15) {
                        color = `rgba(80, 80, 80, 0.6)`; // Gray
                    } else {
                        color = `rgba(235, 235, 235, 0.5)`; // Near-white
                    }

                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full block border-none" />;
}

export default function Footer({ onTermsClick, onPrivacyClick }: FooterProps) {
    return (
        <footer className="font-archivo relative flex flex-col bg-[#f9f9f9] border-t border-black/5">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-16 py-16 px-5 md:px-10 lg:px-20">
                {/* Left Side: Brand, Copyright, Socials, Legal */}
                <div className="flex flex-col gap-6">
                    {/* Brand/Logo */}
                    <div className="flex items-center">
                        <Image src="/icon2.webp" alt="Ore AI" width={30} height={30} />
                    </div>

                    {/* Copyright */}
                    <div className="text-black/60 text-[13px]">
                        <p>© 2026 Ore AI. All rights reserved.</p>
                    </div>

                    {/* Socials */}
                    <div className="flex items-center gap-6">
                        <Link href="https://x.com/SandeepanNandi" className="text-black/40! hover:text-black! transition-colors">
                            <XIcon />
                        </Link>
                        <Link href="https://www.instagram.com/itsore.ai" className="text-black/40! hover:text-black! transition-colors">
                            <InstagramIcon />
                        </Link>
                        <Link href="https://discord.gg/MdKNgxwMHg" className="text-black/40! hover:text-black! transition-colors">
                            <DiscordIcon />
                        </Link>
                    </div>

                    
                </div>

                {/* Right Side: Explore, Compare, Resources, Legal */}
                <div className="flex flex-wrap items-start justify-start md:justify-end gap-x-16 gap-y-10 flex-1">
                    {/* Explore */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-black/80 text-[13px] font-semibold tracking-tight">Explore</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/#features" className="text-black/40! hover:text-black! transition-colors text-[14px]">Features</Link>
                            <Link href="/#pricing" className="text-black/40! hover:text-black! transition-colors text-[14px]">Pricing</Link>
                            <Link href="/#teams" className="text-black/40! hover:text-black! transition-colors text-[14px]">Teams</Link>
                            <Link href="/#faq" className="text-black/40! hover:text-black! transition-colors text-[14px]">FAQ</Link>
                        </nav>
                    </div>

                    {/* Compare */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-black/80 text-[13px] font-semibold tracking-tight">Compare</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/vs/canva" className="text-black/40! hover:text-black! transition-colors text-[14px]">Ore vs Canva</Link>
                            <Link href="/vs/flair" className="text-black/40! hover:text-black! transition-colors text-[14px]">Ore vs Flair.ai</Link>
                            <Link href="/vs/bloom" className="text-black/40! hover:text-black! transition-colors text-[14px]">Ore vs Bloom AI</Link>
                            <Link href="/vs/midjourney" className="text-black/40! hover:text-black! transition-colors text-[14px]">Ore vs Midjourney</Link>
                        </nav>
                    </div>

                    {/* Resources */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-black/80 text-[13px] font-semibold tracking-tight">Resources</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/usecases/social-media" className="text-black/40! hover:text-black! transition-colors text-[14px]">Social Media</Link>
                            <Link href="/usecases/ai-ads" className="text-black/40! hover:text-black! transition-colors text-[14px]">AI Ads</Link>
                            <Link href="/usecases/brand-videos" className="text-black/40! hover:text-black! transition-colors text-[14px]">Brand Videos</Link>
                            <Link href="/usecases/web-design" className="text-black/40! hover:text-black! transition-colors text-[14px]">Web Design</Link>
                        </nav>
                    </div>

                    {/* Legal */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-black/80 text-[13px] font-semibold tracking-tight">Legal</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/terms" className="text-black/40! hover:text-black! transition-colors text-[14px] text-left">Terms of Service</Link>
                            <Link href="/privacy" className="text-black/40! hover:text-black! transition-colors text-[14px] text-left">Privacy Policy</Link>
                            <Link href="/licenses" className="text-black/40! hover:text-black! transition-colors text-[14px] text-left">Licenses</Link>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Extreme Bottom Animated Dot Matrix */}
            <div className="w-full h-45 overflow-hidden border-t-0">
                <DotMatrix />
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
