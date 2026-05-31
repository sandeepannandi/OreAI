"use client";

import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black p-6 overflow-hidden relative">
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

                    <p className="font-archivo text-black max-w-sm mx-auto leading-relaxed text-[16px]">
                        The page you're searching for doesn't belong to Ore AI. This path leads to a dead end in the deep mines.
                    </p>
                </div>

                <div>
                    <Link
                        href="/"
                        className="group relative inline-flex items-center bg-[#C68E17] text-white hover:bg-[#b07d14] gap-2 px-6 py-3 overflow-hidden rounded-lg font-archivo font-semibold text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(198,142,23,0.1)]"
                    >

                        {/* Content Layer */}
                        <span className="relative z-10 text-white">Return to Surface</span>

                    </Link>
                </div>
            </div>
        </div>
    );
}
