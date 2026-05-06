"use client";

import { useEffect, useState, useRef } from "react";
import { X, ArrowRight, ChevronDown, Check, Coins, Info } from "lucide-react";

interface ResizeDropdownProps {
    isOpen: boolean;
    onClose: () => void;
    onResize: (ratio: string) => void;
    imageUrl: string | null;
    currentRatio?: string;
}

const ratios = [
    { id: "1:1", label: "Square (1:1)" },
    { id: "4:3", label: "Landscape (4:3)" },
    { id: "3:4", label: "Portrait (3:4)" },
    { id: "5:4", label: "Portrait (5:4)" },
    { id: "3:2", label: "Landscape (3:2)" },
    { id: "16:9", label: "Widescreen (16:9)" },
    { id: "21:9", label: "Cinematic (21:9)" },
    { id: "9:16", label: "Portrait (9:16)" },
    { id: "4:5", label: "Portrait (4:5)" },
    { id: "2:3", label: "Portrait (2:3)" },
];

const getRatioDims = (ratio: string) => {
    switch (ratio) {
        case "1:1": return { w: "w-8", h: "h-8" };
        case "4:3": return { w: "w-10", h: "h-8" };
        case "3:2": return { w: "w-10", h: "h-7" };
        case "3:4": return { w: "w-8", h: "h-10" };
        case "5:4": return { w: "w-10", h: "h-8" };
        case "16:9": return { w: "w-10", h: "h-6" };
        case "21:9": return { w: "w-12", h: "h-5" };
        case "9:16": return { w: "w-6", h: "h-11" };
        case "4:5": return { w: "w-8", h: "h-11" };
        case "2:3": return { w: "w-7", h: "h-11" };
        default: return { w: "w-10", h: "h-8" };
    }
};

export default function ResizeDropdown({ isOpen, onClose, onResize, imageUrl, currentRatio = "1:1" }: ResizeDropdownProps) {
    const [selectedRatio, setSelectedRatio] = useState("4:3");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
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

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        if (isDropdownOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isDropdownOpen]);

    if (!isRendered) return null;

    const selectedLabel = ratios.find(r => r.id === selectedRatio)?.label || "Landscape (4:3)";
    const dims = getRatioDims(selectedRatio);
    const currentDims = getRatioDims(currentRatio);

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-300 ${
                isVisible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity duration-300 ${
                    isVisible ? "opacity-100" : "opacity-0"
                }`}
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`relative w-[340px] transform rounded-xl bg-[#fff]/98 border border-[#e5e5e5] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 z-10 ${
                    isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-lg font-archivo font-semibold text-black">Resize Image</h2>
                            <p className="text-xs text-[#666] font-archivo leading-tight">
                                AI will extend the canvas to fit the new ratio
                            </p>
                        </div>
                    </div>

                    {/* Visualization */}
                    <div className="flex items-center justify-center gap-3 py-2">
                        <div className="flex flex-col items-center gap-1.5 w-16">
                            <div className="w-12 h-12 flex items-center justify-center">
                                <div className={`${currentDims.w} ${currentDims.h} border-2 border-[#C68E17] rounded-sm`} />
                            </div>
                            <span className="text-xs text-[#C68E17] font-archivo font-bold">{currentRatio}</span>
                        </div>
                        
                        <ArrowRight className="w-3 h-3 text-[#999]" />
                        
                        <div className="flex flex-col items-center gap-1.5 w-16">
                            <div className="w-12 h-12 flex items-center justify-center">
                                <div className={`${dims.w} ${dims.h} border-2 border-[#C68E17] rounded-sm transition-all duration-300`} />
                            </div>
                            <span className="text-xs text-[#C68E17] font-archivo font-bold">{selectedRatio}</span>
                        </div>
                    </div>

                    {/* Aspect Ratio Selector */}
                    <div className="space-y-1 relative z-20">
                        <label className="text-xs font-archivo font-medium text-[#555]">New Aspect Ratio</label>
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full flex items-center justify-between px-3 py-2 bg-[#f9f9f9] border border-[#ddd] rounded-lg hover:border-[#ccc] transition-all group"
                            >
                                <span className="text-xs text-black font-archivo truncate pr-2">{selectedLabel}</span>
                                <ChevronDown className={`w-3 h-3 text-[#666] flex-shrink-0 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute bottom-full left-0 right-0 mb-1 bg-[#fff] px-1 py-1 border border-[#eee] rounded-lg shadow-lg z-[80] overflow-hidden animate-in fade-in slide-in-from-bottom-1 duration-200 max-h-35 overflow-y-auto scroll-hidden">
                                    {ratios.map((ratio) => (
                                        <button
                                            key={ratio.id}
                                            onClick={() => {
                                                setSelectedRatio(ratio.id);
                                                setIsDropdownOpen(false);
                                            }}
                                            className="w-full rounded-lg flex items-center justify-between px-3 py-2 hover:bg-[#f5f5f5] transition-colors"
                                        >
                                            <span className={`text-[11px] font-archivo ${selectedRatio === ratio.id ? 'text-black font-bold' : 'text-[#666]'}`}>
                                                {ratio.label}
                                            </span>
                                            {selectedRatio === ratio.id && <Check className="w-2.5 h-2.5 text-[#C68E17]" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1">
                            <Coins className="w-3 h-3 text-[#C68E17]" />
                            <span className="text-sm text-[#333] font-archivo">1 credit</span>
                        </div>
                        <button
                            onClick={() => onResize(selectedRatio)}
                            className="bg-[#C68E17] hover:bg-[#b07d14] text-white px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.2)] rounded-lg text-xs font-archivo font-semibold transition-all whitespace-nowrap"
                        >
                            Resize
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
