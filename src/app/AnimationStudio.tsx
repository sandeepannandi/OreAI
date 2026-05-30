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
    const fileInputRef = useRef<HTMLInputElement>(null);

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
                                <img src={assetUrl} alt="Asset" className="max-w-full max-h-[500px] object-contain" />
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

                            {/* Placeholders for upcoming Phase 2/3 controls */}
                            <div className="space-y-4 opacity-50 cursor-not-allowed">
                                <div className="h-[1px] bg-black/5" />
                                <div className="text-[10px] font-bold text-black/40 uppercase tracking-wider">Animation Presets</div>
                                <div className="grid grid-cols-2 gap-2">
                                    {['Float', 'Zoom', 'Draw', 'Fade'].map(p => (
                                        <div key={p} className="p-3 rounded-lg border border-black/5 flex items-center justify-center text-[10px] font-archivo font-bold">
                                            {p}
                                        </div>
                                    ))}
                                </div>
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
