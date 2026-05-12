"use client";

import { useEffect, useState } from "react";
import { Zap, Image as ImageIcon, Video, Calendar } from "lucide-react";

interface UsageModalProps {
    isOpen: boolean;
    onClose: () => void;
    credits: number;
    maxCredits?: number;
    assetsCount?: number;
    maxAssets?: number;
    resetDate?: string;
}

export default function UsageModal({ 
    isOpen, 
    onClose, 
    credits, 
    maxCredits = 100,
    assetsCount = 0,
    maxAssets = 100,
    resetDate = "Oct 1, 2024"
}: UsageModalProps) {
    const [isRendered, setIsRendered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    const usedCredits = Math.max(0, maxCredits - credits);
    const creditUsagePercentage = Math.min(100, Math.max(0, (usedCredits / maxCredits) * 100));
    
    const assetUsagePercentage = Math.min(100, Math.max(0, (assetsCount / maxAssets) * 100));

    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-all duration-300 ${
                isVisible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`relative w-full max-w-xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${
                    isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-playfair text-2xl font-semibold text-black">
                                Usage & Limits
                            </h2>
                        </div>
                        <p className="font-archivo text-sm text-[#888]">
                            Monitor your consumption across credits and assets.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-8">
                    {/* Credits Progress */}
                    <div>
                        <div className="flex items-end justify-between mb-3">
                            <div>
                                <span className="text-3xl font-archivo font-bold text-black">{credits}</span>
                                <span className="text-sm font-archivo text-[#666] ml-2">credits remaining</span>
                            </div>
                            <div className="text-sm font-archivo font-medium text-[#444]">
                                {usedCredits} / {maxCredits} used
                            </div>
                        </div>
                        
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-[#C68E17] transition-all duration-1000 ease-out rounded-full"
                                style={{ width: `${creditUsagePercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Assets Progress */}
                    <div>
                        <div className="flex items-end justify-between mb-3">
                            <div>
                                <span className="text-3xl font-archivo font-bold text-black">{Math.max(0, maxAssets - assetsCount)}</span>
                                <span className="text-sm font-archivo text-[#666] ml-2">assets remaining</span>
                            </div>
                            <div className="text-sm font-archivo font-medium text-[#444]">
                                {assetsCount} / {maxAssets} generated
                            </div>
                        </div>
                        
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-[#C68E17] transition-all duration-1000 delay-300 ease-out rounded-full"
                                style={{ width: `${assetUsagePercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-4 bg-gray-50 rounded-xl p-5 border border-gray-200">
                        
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <Zap className="w-4 h-4 text-black" />
                                <span>Credits Used</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{usedCredits} Credits</span>
                        </div>

                        <div className="h-[1px] w-full bg-gray-200" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <ImageIcon className="w-4 h-4 text-black" />
                                <span>Asset Generated</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{assetsCount} Assets</span>
                        </div>

                        <div className="h-[1px] w-full bg-gray-200" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <Calendar className="w-4 h-4 text-black" />
                                <span>Cycle Resets</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{resetDate || "End of Month"}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
