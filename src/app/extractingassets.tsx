"use client";

import Image from "next/image";
import React from "react";

type ExtractingAssetsProps = {
    extractionUrl: string;
};

export default function ExtractingAssets({ extractionUrl }: ExtractingAssetsProps) {
    return (
        <div className="flex-1 bg-[#000] flex flex-col items-center justify-start py-10 px-4 md:px-12 overflow-y-auto scroll-hidden">
            <h1 className="text-4xl font-playfair text-white mb-16 text-center tracking-tight">Extracting your brand identity</h1>

            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {/* Card 1: Logo Placeholder */}
                <div
                    className="aspect-[3/2] bg-[#111] rounded-2xl flex items-center justify-center overflow-hidden border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all animate-appear"
                    style={{ animationDelay: "0ms" }}
                >
                    <div className="w-4/5 h-4/5 bg-white rounded-xl flex items-center justify-center shadow-inner">
                        <div className="text-8xl font-archivo font-bold text-black flex items-center justify-center">
                            <span className="text-black">{`{`}</span>
                            <span className="mx-2">B</span>
                            <span className="text-black">{`}`}</span>
                        </div>
                    </div>
                </div>

                {/* Card 2: Description */}
                <div
                    className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex items-center transition-all animate-appear"
                    style={{ animationDelay: "300ms" }}
                >
                    <p className="font-archivo text-[#ccc] text-[16px] leading-relaxed">
                        Bootstrap is a powerful, extensible, and feature-packed frontend toolkit. It enables developers to build and customize fast, responsive websites utilizing Sass, prebuilt grid systems, components, and robust JavaScript plugins.
                    </p>
                </div>

                {/* Card 3: Link Preview */}
                <div
                    className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center transition-all animate-appear"
                    style={{ animationDelay: "400ms" }}
                >
                    <div className="flex items-center gap-3 mb-0 bg-[#1a1a1a] border border-[#222] rounded-tl-md rounded-tr-md px-3 py-[8px] w-fit">
                        <div className="w-5 h-5 bg-[#6f42c1] rounded flex items-center justify-center text-[10px] font-bold text-white shadow-lg">B</div>
                        <span className="text-[12px] font-archivo font-medium text-white">Bootstrap · The most popular HTM...</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#888] bg-[#080808] border border-[#222] rounded-bl-md rounded-br-md rounded-tr-md px-4 py-3 w-full">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span className="text-sm font-archivo text-[#aaa]">{extractionUrl.replace("https://", "")}</span>
                    </div>
                </div>

                {/* Tagline & Fonts Column */}
                <div className="flex flex-col gap-3">
                    {/* Card 4: Tagline */}
                    <div
                        className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-start transition-all animate-appear"
                        style={{ animationDelay: "500ms" }}
                    >
                        <span className="font-playfair text-[#888] text-[18px]  mb-6">Tagline</span>
                        <p className="font-playfair text-2xl font-medium text-white italic leading-tight">
                            "Build fast, responsive sites with Bootstrap."
                        </p>
                    </div>

                    {/* Card: Fonts */}
                    <div
                        className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-start transition-all animate-appear"
                        style={{ animationDelay: "600ms" }}
                    >
                        <span className="font-playfair text-[#888] text-[18px] mb-6">Fonts</span>
                        <div className="space-y-1">
                            <div className="flex items-center justify-between border-b border-[#222] pb-3">
                                <span className="font-archivo text-white text-md font-medium">Archivo</span>
                                <span className="text-[#555] text-sm italic">Sans Serif</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-[#222] pb-3">
                                <span className="font-playfair text-white text-md font-medium">Playfair Display</span>
                                <span className="text-[#555] text-sm italic">Serif</span>
                            </div>
                            <div className="flex items-center justify-between pb-1">
                                <span className="font-geist text-white text-md font-medium">Geist</span>
                                <span className="text-[#555] text-sm italic">Sans Serif</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 5: Screenshot Placeholder */}
                <div
                    className="bg-[#000] rounded-2xl overflow-hidden border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] relative transition-all h-full min-h-[300px] animate-appear"
                    style={{ animationDelay: "700ms" }}
                >
                    <Image
                        src="/screenshot.png"
                        alt="Website Screenshot"
                        fill
                        className="object-cover opacity-80"
                    />
                </div>

                {/* Checklist & Colors Column */}
                <div className="flex flex-col gap-3">
                    {/* Card 6: Checklist */}
                    <div
                        className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col transition-all animate-appear"
                        style={{ animationDelay: "900ms" }}
                    >
                        <h3 className="font-playfair text-[#888] text-[18px] mb-8">Understanding the brand</h3>
                        <div className="space-y-4 flex-1">
                            <div className="flex items-center gap-4">
                                <div className="w-5 h-5 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" className="w-3 h-3 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="3">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                </div>
                                <span className="font-archivo text-[14px] text-[#ccc]">Mapping visual patterns</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-5 h-5 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" className="w-3 h-3 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="3">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                </div>
                                <span className="font-archivo text-[14px] text-[#ccc]">Capturing the color palette</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-5 h-5 border-[1.5px] border-[#333] rounded-full flex items-center justify-center animate-spin">
                                    <div className="w-full h-full border-t-2 border-[#C68E17] rounded-full"></div>
                                </div>
                                <span className="font-archivo text-[14px] text-[#ccc]">Learning the aesthetics</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 7: Colors */}
                    <div
                        className="bg-[#111] rounded-2xl p-8 border border-[#222] shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col transition-all animate-appear"
                        style={{ animationDelay: "800ms" }}
                    >
                        <span className="font-playfair text-[#888] text-[18px] mb-6">Colors</span>
                        <div className="grid grid-cols-5 gap-3">
                            <div className="flex flex-col gap-2">
                                <div className="w-full aspect-square w-[40px] h-[40px] bg-[#6f42c1] rounded-md border border-[#333] shadow-lg"></div>
                                <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-wider">#6F42C1</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="w-full aspect-square w-[40px] h-[40px] bg-[#111] rounded-md border border-[#333] shadow-lg"></div>
                                <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-wider">#111111</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="w-full aspect-square w-[40px] h-[40px] bg-[#C68E17] rounded-md border border-[#333] shadow-lg"></div>
                                <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-wider">#C68E17</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="w-full aspect-square w-[40px] h-[40px] bg-[#0a0a0a] rounded-md border border-[#333] shadow-lg"></div>
                                <span className="text-[10px] font-archivo text-[#666] text-center uppercase tracking-wider">#0A0A0A</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
