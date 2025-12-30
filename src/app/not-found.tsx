"use client";

import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#000] text-white p-6 overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C68E17]/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Main Content */}
            <div className="flex flex-col items-center text-center z-10 max-w-2xl w-full">
                {/* Lottie Animation */}
                <div
                    className="w-full max-w-md h-[320px] mb-12"
                >
                    <DotLottieReact
                        src="/uploads/404.lottie"
                        loop
                        autoplay
                    />
                </div>

                <div
                    className="space-y-4 mb-6"
                >

                    <p className="font-archivo text-[#888] max-w-sm mx-auto leading-relaxed text-[16px]">
                        The vein you're searching for seems to have run dry. This path leads to a dead end in the deep mines.
                    </p>
                </div>

                <div>
                    <Link
                        href="/"
                        className="group relative inline-flex items-center gap-2 px-6 py-3 overflow-hidden rounded-lg font-archivo font-semibold text-sm transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                    >
                        {/* Glossy Background Layer */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#C68E17] via-[#E8AF30] to-[#C68E17] transition-all duration-500" />

                        {/* Content Layer */}
                        <span className="relative z-10 text-black">Return to Surface</span>
                        <div className="relative z-10 p-1 bg-black/10 rounded-full transition-transform duration-200 group-hover:rotate-[-45deg] group-hover:bg-black/20">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-4 h-4 text-black"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
