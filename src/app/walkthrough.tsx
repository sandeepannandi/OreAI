"use client";

import { useState, useEffect } from "react";
import { Sparkles, Lightbulb, Image as ImageIcon, ChevronRight, Video, Zap, ArrowLeft } from "lucide-react";

type WalkthroughProps = {
    onClose: () => void;
};

export default function Walkthrough({ onClose }: WalkthroughProps) {
    const [step, setStep] = useState(1);
    const [imgIndex, setImgIndex] = useState(0);

    const imagesStep1 = ['/uploads/w1.webp', '/uploads/w2.webp', '/uploads/w3.webp'];
    const imagesStep2 = ['/uploads/w4.webp', '/uploads/w5.webp'];

    useEffect(() => {
        if (step > 2) return;
        
        const interval = setInterval(() => {
            setImgIndex((prev) => {
                const max = step === 1 ? imagesStep1.length : imagesStep2.length;
                return (prev + 1) % max;
            });
        }, 5000);
        
        return () => clearInterval(interval);
    }, [step]);

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => Math.max(1, prev - 1));

    const currentImages = step === 1 ? imagesStep1 : imagesStep2;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
            <div
                className="w-full max-w-3xl transform rounded-xl bg-white border border-black/5 shadow-[0_40px_80px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden min-h-[480px] relative"
            >
                {/* Content Area */}
                <div className="flex flex-1">
                    {/* Left Side - Text Content */}
                    <div className="flex-[3] p-8 md:p-8 flex flex-col">
                        <div className="space-y-6 flex-1">
                            {/* Progress Dots */}
                            <div className="flex gap-2 mb-6">
                                {[1, 2, 3].map((s) => (
                                    <div
                                        key={s}
                                        className={`h-1 rounded-full transition-all duration-300 ${step === s ? "w-6 bg-[#C68E17]" : "w-1.5 bg-black/10"}`}
                                    />
                                ))}
                            </div>

                            {/* Step 1: Welcome */}
                            {step === 1 && (
                                <div className="space-y-10">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black leading-tight">
                                            Welcome to Ore
                                        </h1>
                                        <p className="font-archivo text-sm text-black/40">
                                            Here's what you can do with Ore
                                        </p>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-black/[0.03] text-[#C68E17]">
                                                <Sparkles className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-medium text-sm text-black">Generate brand assets in seconds</h3>
                                                <p className="font-archivo text-xs text-black/50">Describe what you want and watch Ore create branded visuals.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-black/[0.03] text-[#C68E17]">
                                                <Lightbulb className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-medium text-sm text-black">Try ideas from Ore</h3>
                                                <p className="font-archivo text-xs text-black/50">Need inspiration? Use our curated ideas to kickstart your process.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-black/[0.03] text-[#C68E17]">
                                                <ImageIcon className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-medium text-sm text-black">Add your own images</h3>
                                                <p className="font-archivo text-xs text-black/50">Upload your own assets and maintain brand consistency.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: There's More */}
                            {step === 2 && (
                                <div className="space-y-10">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black leading-tight">
                                            There's more
                                        </h1>
                                        <p className="font-archivo text-sm text-black/40">
                                            Expand your brand content
                                        </p>
                                    </div>

                                    <div className="space-y-9">
                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-black/[0.03] text-[#C68E17]">
                                                <Video className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-medium text-sm text-black">Brand SaaS Videos</h3>
                                                <p className="font-archivo text-xs text-black/50">Create high-quality product videos using Remotion prompts.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-black/[0.03] text-[#C68E17]">
                                                <Zap className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-medium text-sm text-black">Animate Images</h3>
                                                <p className="font-archivo text-xs text-black/50">Turn static brand assets into engaging dynamic animations.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Ready */}
                            {step === 3 && (
                                <div className="space-y-10">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black leading-tight">
                                            You're ready!
                                        </h1>
                                        <p className="font-archivo text-sm text-black/40">
                                            A few tips to get started
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-4 p-3 rounded-lg">
                                            <div className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center text-[12px] font-medium text-black shrink-0">1</div>
                                            <p className="font-archivo text-sm text-black/80 font-medium">Be specific with your prompts for the best results.</p>
                                        </div>
                                        <div className="flex items-center gap-4 p-3 rounded-lg">
                                            <div className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center text-[12px] font-medium text-black shrink-0">2</div>
                                            <p className="font-archivo text-sm text-black/80 font-medium">Add all the edits in one prompt for best results.</p>
                                        </div>
                                        <div className="flex items-center gap-4 p-3 rounded-lg">
                                            <div className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center text-[12px] font-medium text-black shrink-0">3</div>
                                            <p className="font-archivo text-sm text-black/80 font-medium">Customize your brand system tokens easily.</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Controls */}
                        <div className="flex items-center justify-between pt-8 mt-auto">
                            <div className="flex items-center gap-4">
                                {step > 1 ? (
                                    <button
                                        onClick={prevStep}
                                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-black/5 transition-all group"
                                    >
                                        <ArrowLeft className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" />
                                        <span className="text-sm font-archivo font-medium text-black/40 group-hover:text-black transition-colors">Back</span>
                                    </button>
                                ) : (
                                    <div /> 
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={onClose}
                                    className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors font-archivo text-sm font-medium"
                                >
                                    Skip
                                </button>
                                <button
                                    onClick={step === 3 ? onClose : nextStep}
                                    className="px-5 py-2 rounded-lg bg-[#C68E17] hover:bg-[#b07d14] text-white font-archivo font-medium text-sm transition-all flex items-center gap-1.5 active:scale-95"
                                >
                                    <span>{step === 3 ? "Start Creating" : "Next"}</span>
                                    {step !== 3}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Visual Section (Gray Area) */}
                    {(step === 1 || step === 2) && (
                        <div className="hidden md:flex flex-[2] bg-[#f8f8f8] border-l border-black/5 relative">
                            <img 
                                src={currentImages[imgIndex % currentImages.length]} 
                                alt="Walkthrough visual"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
