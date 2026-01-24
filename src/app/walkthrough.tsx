"use client";

import { useState } from "react";
import { Sparkles, Lightbulb, Image as ImageIcon, Check, ChevronRight, Briefcase, Palette, Code, Megaphone, BarChart, MoreHorizontal } from "lucide-react";

type WalkthroughProps = {
    onClose: () => void;
};

export default function Walkthrough({ onClose }: WalkthroughProps) {
    const [step, setStep] = useState(1);
    const [selectedRole, setSelectedRole] = useState<string | null>(null);

    const roles = [
        { id: "founder", label: "Founder", icon: <Sparkles className="w-4 h-4" /> },
        { id: "freelancer", label: "Freelancer", icon: <Briefcase className="w-4 h-4" /> },
        { id: "designer", label: "Designer", icon: <Palette className="w-4 h-4" /> },
        { id: "developer", label: "Developer", icon: <Code className="w-4 h-4" /> },
        { id: "marketing", label: "Marketing", icon: <Megaphone className="w-4 h-4" /> },
        { id: "sales", label: "Sales", icon: <BarChart className="w-4 h-4" /> },
        { id: "other", label: "Other", icon: <MoreHorizontal className="w-4 h-4" /> },
    ];

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => Math.max(1, prev - 1));

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
            <div
                className="w-full max-w-3xl transform rounded-xl bg-white border border-[#222] shadow-[0_24px_80px_rgba(0,0,0,0.8)] transition-all duration-300 scale-100 flex flex-col overflow-hidden min-h-[500px] relative"
            >
                {/* Content Area */}
                <div className="flex flex-1">
                    {/* Left/Main Side */}
                    <div className={`${step === 1 ? 'flex-[3]' : 'flex-1'} p-8 md:p-8 flex flex-col`}>
                        <div className="space-y-6 flex-1">
                            {/* Progress Dots */}
                            <div className="flex gap-2">
                                {[1, 2, 3].map((s) => (
                                    <div
                                        key={s}
                                        className={`h-1 rounded-full transition-all duration-300 ${step === s ? "w-6 bg-[#C68E17]" : "w-1.5 bg-black/10"}`}
                                    />
                                ))}
                            </div>

                            {/* Step 1: Welcome */}
                            {step === 1 && (
                                <div className="space-y-6 animate-in fade-in duration-500">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black tracking-tight leading-tight">
                                            Welcome to Ore
                                        </h1>
                                        <p className="font-archivo text-base text-gray-500">
                                            Here's what you can do with Ore
                                        </p>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex items-start gap-4 p-4 rounded-xl">
                                            <div className="p-2 rounded-lg bg-gray-100 text-black">
                                                <Sparkles className="w-4 h-4 text-black" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-semibold text-[15px] text-black">Generate any brand assets in seconds</h3>
                                                <p className="font-archivo text-[13px] text-gray-400">Describe what you want and watch Ore create branded visuals in seconds.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 p-4 rounded-xl">
                                            <div className="p-2 rounded-lg bg-gray-100 text-black">
                                                <Lightbulb className="w-4 h-4 text-black" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-semibold text-[15px] text-black">Try ideas from Ore</h3>
                                                <p className="font-archivo text-[13px] text-gray-400">Need inspiration? Use our curated ideas to kickstart your creative process.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 p-4 rounded-xl">
                                            <div className="p-2 rounded-lg bg-gray-100 text-black">
                                                <ImageIcon className="w-4 h-4 text-black" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h3 className="font-archivo font-semibold text-[15px] text-black">Add your own images</h3>
                                                <p className="font-archivo text-[13px] text-gray-400">Upload your own assets and maintain brand consistency across all visuals.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Personalization */}
                            {step === 2 && (
                                <div className="space-y-6 animate-in fade-in duration-500">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black tracking-tight leading-tight">
                                            Personalize your experience
                                        </h1>
                                        <p className="font-archivo text-base text-gray-500">
                                            Ore will create images tailored to your preferences
                                        </p>
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <div className="grid grid-cols-2 gap-2.5">
                                            {roles.map((role) => (
                                                <button
                                                    key={role.id}
                                                    onClick={() => setSelectedRole(role.id)}
                                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all ${selectedRole === role.id
                                                        ? "bg-black border-black text-white shadow-md"
                                                        : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                                                        }`}
                                                >
                                                    <span className={selectedRole === role.id ? "text-white" : "text-black"}>{role.icon}</span>
                                                    <span className="font-archivo text-xs font-medium">{role.label}</span>
                                                    {selectedRole === role.id && <Check className="ml-auto w-3 h-3 text-white" />}
                                                </button>
                                            ))}
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 font-archivo tracking-widest uppercase">Question 1 of 1</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Ready */}
                            {step === 3 && (
                                <div className="space-y-6 animate-in fade-in duration-500">
                                    <div className="space-y-2">
                                        <h1 className="font-playfair text-3xl font-semibold text-black tracking-tight leading-tight">
                                            You're ready to go!
                                        </h1>
                                        <p className="font-archivo text-base text-gray-500">
                                            A few tips to get the most out of Ore
                                        </p>
                                    </div>

                                    <div className="space-y-4 pt-4">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-4 p-3 rounded-xl bg-gray-50/50">
                                                <div className="w-7 h-7 rounded-full bg-gray-100 border border-gray-100 flex items-center justify-center text-xs font-bold text-black shrink-0">1</div>
                                                <p className="font-archivo text-sm text-gray-700 font-medium">Be specific with your prompts for the best results.</p>
                                            </div>
                                            <div className="flex items-center gap-4 p-3 rounded-xl">
                                                <div className="w-7 h-7 rounded-full bg-gray-100 border border-gray-100 flex items-center justify-center text-xs font-bold text-black shrink-0">2</div>
                                                <p className="font-archivo text-sm text-gray-700 font-medium">Add all the edits in one prompt for best results.</p>
                                            </div>
                                            <div className="flex items-center gap-4 p-3 rounded-xl">
                                                <div className="w-7 h-7 rounded-full bg-gray-100 border border-gray-100 flex items-center justify-center text-xs font-bold text-black shrink-0">3</div>
                                                <p className="font-archivo text-sm text-gray-700 font-medium">You can customize all the personalized prompts yourself for best results.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Controls - Only for Steps 2 and 3 */}
                        {step !== 1 && (
                            <div className="flex items-center justify-end pt-10 mt-auto gap-6">
                                <button
                                    onClick={prevStep}
                                    className="font-archivo font-semibold text-sm text-gray-400 hover:text-black transition-colors mr-auto"
                                >
                                    Back
                                </button>

                                <div className="flex items-center gap-6">
                                    <button
                                        onClick={onClose}
                                        className="font-archivo font-semibold text-sm text-gray-400 hover:text-black transition-colors"
                                    >
                                        Skip
                                    </button>
                                    <button
                                        onClick={step === 3 ? onClose : nextStep}
                                        disabled={step === 2 && !selectedRole}
                                        className={`px-12 py-2.5 rounded-xl font-archivo font-semibold text-sm shadow-md transition-all flex items-center gap-1.5 ${step === 2 && !selectedRole
                                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                            : "bg-black text-white hover:bg-black/85"
                                            }`}
                                    >
                                        <span>{step === 3 ? "Start Creating" : "Next"}</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Side - Only for Step 1 */}
                    {step === 1 && (
                        <div className="hidden md:flex flex-[2] items-center justify-center p-8">
                            <div className="w-full aspect-[4/5] bg-white rounded-2xl border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-transparent pointer-events-none" />
                                <div className="flex flex-col items-center gap-3 text-gray-300">
                                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center">
                                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-gray-200 border-b-[6px] border-b-transparent ml-1" />
                                    </div>
                                    <span className="text-[10px] font-archivo font-bold uppercase tracking-widest">Video Overview</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Floating Buttons for Step 1 - Positioned absolutely to match Steps 2 & 3 */}
                {step === 1 && (
                    <div className="absolute bottom-8 right-8 flex items-center gap-6 z-10">
                        <button
                            onClick={onClose}
                            className="font-archivo font-semibold text-sm text-gray-400 hover:text-black transition-colors"
                        >
                            Skip
                        </button>
                        <button
                            onClick={nextStep}
                            className="px-12 py-2.5 rounded-xl font-archivo font-semibold text-sm shadow-md transition-all flex items-center gap-1.5 bg-black text-white hover:bg-black/85"
                        >
                            <span>Next</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
