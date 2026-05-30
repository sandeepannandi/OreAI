"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Zap, LucideImage, FileCode, ArrowRight, Loader2 } from "lucide-react";

interface AnimationStudioProps {
    onBack: () => void;
}

type StudioView = "upload" | "editor";
type AssetType = "image" | "svg";

export default function AnimationStudio({ onBack }: AnimationStudioProps) {
    const [view, setView] = useState<StudioView>("upload");
    const [assetType, setAssetType] = useState<AssetType | null>(null);
    const [assetUrl, setAssetUrl] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [animationSettings, setAnimationSettings] = useState({
        type: "none",
        intensity: 50,
        duration: 3,
        loop: true
    });
    const fileInputRef = useRef<HTMLInputElement>(null);
    const assetRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    // Initial load of GSAP
    React.useEffect(() => {
        if (typeof window !== "undefined") {
            import("gsap").then((gsapModule) => {
                const gsap = gsapModule.default;
                // Keep a reference if needed
            });
        }
    }, []);

    // Animation Logic
    React.useEffect(() => {
        if (view !== "editor" || !assetRef.current) return;
        
        import("gsap").then((gsapModule) => {
            const gsap = gsapModule.default;
            
            // Kill previous timeline
            if (timelineRef.current) {
                timelineRef.current.kill();
            }

            const ctx = gsap.context(() => {
                const tl = gsap.timeline({ repeat: animationSettings.loop ? -1 : 0 });
                timelineRef.current = tl;

                const target = assetRef.current;
                const factor = animationSettings.intensity / 100;
                const dur = animationSettings.duration;

                gsap.set(target, { clearProps: "all" });

                switch (animationSettings.type) {
                    case "ken-burns":
                        tl.fromTo(target, 
                            { scale: 1, x: 0, y: 0 },
                            { scale: 1 + (0.3 * factor), x: 20 * factor, y: 10 * factor, duration: dur, ease: "none" }
                        ).to(target, { scale: 1, x: 0, y: 0, duration: dur, ease: "none" });
                        break;
                    case "pan":
                        tl.fromTo(target,
                            { x: -30 * factor },
                            { x: 30 * factor, duration: dur, ease: "power1.inOut" }
                        ).to(target, { x: -30 * factor, duration: dur, ease: "power1.inOut" });
                        break;
                    case "pulse":
                        tl.to(target, {
                            scale: 1 + (0.15 * factor),
                            duration: dur / 2,
                            ease: "sine.inOut"
                        }).to(target, {
                            scale: 1,
                            duration: dur / 2,
                            ease: "sine.inOut"
                        });
                        break;
                    case "float":
                        tl.to(target, {
                            y: -20 * factor,
                            duration: dur / 2,
                            ease: "sine.inOut"
                        }).to(target, {
                            y: 0,
                            duration: dur / 2,
                            ease: "sine.inOut"
                        });
                        break;
                    default:
                        gsap.set(target, { scale: 1, x: 0, y: 0 });
                }
            });

            return () => ctx.revert();
        });
    }, [view, animationSettings, assetType]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        processFile(file);
    };

    const processFile = (file: File) => {
        setIsProcessing(true);
        const type = file.type === "image/svg+xml" ? "svg" : "image";
        
        const reader = new FileReader();
        reader.onload = (e) => {
            setAssetUrl(e.target?.result as string);
            setAssetType(type as AssetType);
            
            // Simulate brief processing for UX
            setTimeout(() => {
                setView("editor");
                setIsProcessing(false);
            }, 800);
        };
        reader.readAsDataURL(file);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) processFile(file);
    };

    if (view === "editor") {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="w-full max-w-6xl bg-white overflow-hidden flex flex-col lg:flex-row h-[700px]">
                    {/* Preview Area (Rendered by GSAP later) */}
                    <div className="flex-1 relative flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-black/5">
                        
                        <button 
                            onClick={() => setView("upload")}
                            className="absolute top-4 right-4 p-2 bg-white border border-black/10 rounded-md text-black/50 hover:text-black transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        {assetUrl && (
                            <div className="relative max-w-full max-h-full rounded-md overflow-hidden group">
                                <div ref={assetRef} className="will-change-transform">
                                    <img src={assetUrl} alt="Asset" className="max-w-full max-h-[500px] object-contain" />
                                </div>
                            </div>
                        )}
                        
                        
                    </div>

                    {/* Control Panel (Phase 2 & 3) */}
                    <div className="w-full lg:w-80 p-4 flex flex-col gap-6">
                        <div className="space-y-1">
                            <h2 className="text-lg font-archivo font-semibold text-black">Animation Studio</h2>
                            <p className="text-sm text-black/50 font-archivo leading-tight">Adjust parameters for manual motion.</p>
                        </div>

                        <div className="flex-1 overflow-y-auto scroll-hidden space-y-4">
                            <div className="space-y-4">
                                <span className="text-xs font-medium text-black/60">Pipeline : {assetType} animation</span>
                                    <div className="flex-1">
                                        <div className="text-xs font-medium text-black/60">Status : Ready to animate</div>
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            {/* Preset Selection */}
                            <div className="space-y-3">
                                <span className="text-[10px] font-medium text-black/50 uppercase">Animation Preset</span>
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    {[
                                        { id: "ken-burns", label: "Ken Burns", icon: <LucideImage className="w-3 h-3" /> },
                                        { id: "pan", label: "Smooth Pan", icon: <ArrowRight className="w-3 h-3" /> },
                                        { id: "pulse", label: "Gentle Pulse", icon: <Zap className="w-3 h-3" /> },
                                        { id: "float", label: "Float", icon: <FileCode className="w-3 h-3" /> }
                                    ].map((preset) => (
                                        <button
                                            key={preset.id}
                                            onClick={() => setAnimationSettings(s => ({ ...s, type: preset.id }))}
                                            className={`p-3 rounded-md border transition-all flex flex-col items-start gap-2 group ${
                                                animationSettings.type === preset.id 
                                                ? "border-[#C68E17] bg-[#C68E17]/5 text-black" 
                                                : "border-black/5 hover:border-black/10 text-black/40 hover:text-black/60"
                                            }`}
                                        >
                                            <div className={`p-1.5 rounded-sm transition-colors ${animationSettings.type === preset.id ? 'bg-[#C68E17] text-white' : 'bg-black/5 group-hover:bg-black/10'}`}>
                                                {preset.icon}
                                            </div>
                                            <span className="text-[12px] font-archivo font-semibold">{preset.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Intensity Slider */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Intensity</span>
                                    <span className="text-[11px] font-archivo font-bold text-[#C68E17]">{animationSettings.intensity}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="100" 
                                    value={animationSettings.intensity}
                                    onChange={(e) => setAnimationSettings(s => ({ ...s, intensity: parseInt(e.target.value) }))}
                                    className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                />
                            </div>

                            {/* Duration Slider */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Speed</span>
                                    <span className="text-[11px] font-archivo font-bold text-[#C68E17]">{animationSettings.duration}s</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="1" 
                                    max="10" 
                                    step="0.5"
                                    value={animationSettings.duration}
                                    onChange={(e) => setAnimationSettings(s => ({ ...s, duration: parseFloat(e.target.value) }))}
                                    className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                />
                            </div>

                            {/* Loop Toggle */}
                            <div className="flex items-center justify-between p-3 rounded-lg bg-black/[0.02] border border-black/5">
                                <span className="text-[11px] font-archivo font-bold text-black/60">Infinite Loop</span>
                                <button 
                                    onClick={() => setAnimationSettings(s => ({ ...s, loop: !s.loop }))}
                                    className={`w-10 h-5 rounded-full transition-colors relative ${animationSettings.loop ? 'bg-[#C68E17]' : 'bg-black/10'}`}
                                >
                                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${animationSettings.loop ? 'left-6' : 'left-1'}`} />
                                </button>
                            </div>
                        </div>

                        <button className="w-full py-3 bg-[#C68E17] text-white rounded-xl font-archivo font-bold text-sm shadow-lg shadow-[#C68E17]/20 flex items-center justify-center gap-2 hover:bg-[#B07D14] transition-colors">
                            <span>Export Asset</span>
                            <Zap className="w-4 h-4 fill-current" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col items-center p-6 pl-8 pt-4">
            <div className="w-full max-w-5xl flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="space-y-1">
                    <h2 className="text-2xl font-playfair font-medium text-black">Animation Studio</h2>
                    <p className="text-sm text-black/50 font-archivo">
                        Manual Image-to-Motion, Logo Animations, and SVG motion without AI unpredictability.
                    </p>
                </div>
            </div>

            <div className="w-full max-w-6xl flex flex-col items-center">
                {/* Upload Zone */}
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={onDrop}
                    className="w-full aspect-[21/9] max-h-[300px] border-1 border-dashed border-black/10 hover:border-[#C68E17]/10 rounded-xl bg-[#f9f9f9] flex flex-col items-center justify-center gap-6 cursor-pointer group relative overflow-hidden"
                >
                    {isProcessing ? (
                        <div className="flex flex-col items-center gap-4">
                            <Loader2 className="w-8 h-8 text-[#C68E17] animate-spin" />
                            <span className="text-sm font-archivo font-medium text-black/40">Identifying asset type...</span>
                        </div>
                    ) : (
                        <>
                            <div className="absolute inset-0 transition-opacity duration-700 pointer-events-none" />
                            
                            <div className="flex items-center justify-center">
                                <img src="/uploads/upload.svg" alt="Upload" className="w-34 h-22 object-contain" />
                            </div>

                            <div className="text-center space-y-1 z-10">
                                <h3 className="text-md font-archivo font-medium text-black">Drag your PNG, JPG, or SVG logo</h3>
                                <p className="text-sm text-black/30">Maximum file size 25MB. Transparent assets recommended.</p>
                            </div>

                            <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#C68E17] text-white text-sm cursor-pointer font-archivo font-medium">
                                <span>Browse Files</span>
                            </button>
                        </>
                    )}
                    
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept="image/*,.svg" 
                        className="hidden"
                    />
                </div>
            </div>
        </div>
    );
}
