"use client";

import { X, Image as ImageIcon, Upload, Grid3x3, Check } from "lucide-react";

type LibraryProps = {
    isOpen: boolean;
    onClose: () => void;
    images?: string[];
    selectedImages?: string[];
    onSelect?: (image: string) => void;
};

export default function Library({ 
    isOpen, 
    onClose, 
    images = [], 
    selectedImages = [], 
    onSelect 
}: LibraryProps) {
    const totalImages = images.length;
    const estimatedSize = (totalImages * 0.1).toFixed(1);

    return (
        <div
            className={`fixed left-[315px] top-[80px] ml-4 w-[250px] h-[370px] flex flex-col bg-[#0a0a0a] border border-[#222] rounded-xl shadow-[0_24px_50px_rgba(0,0,0,0.9)] transition-all duration-300 ease-out z-[100] ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
                }`}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#222]">
                <div className="flex items-center gap-2">
                    <h2 className="font-archivo text-[10px] font-semibold text-[#fff] uppercase tracking-[0.2em]">Library</h2>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
                {images.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-8">
                        <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-4">
                            <ImageIcon className="w-6 h-6 text-[#555]" />
                        </div>
                        <h3 className="font-archivo text-sm font-semibold text-[#fff] mb-2">
                            No images yet
                        </h3>
                        <p className="font-archivo text-[12px] text-[#666] max-w-[180px]">
                            Images used to generate content will appear here once extracted
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-2">
                        {images.map((img, i) => {
                            const isSelected = selectedImages.includes(img);
                            return (
                                <div 
                                    key={i} 
                                    onClick={() => onSelect?.(img)}
                                    className={`aspect-square rounded-sm overflow-hidden border transition-all cursor-pointer group relative ${
                                        isSelected ? 'border-[#C68E17]' : 'border-[#222]'
                                    }`}
                                >
                                    <img 
                                        src={img} 
                                        alt="" 
                                        className={`w-full h-full object-cover transition-transform duration-500`} 
                                    />
                                    {isSelected && (
                                        <div className="absolute top-1 right-1 w-4 h-4 bg-[#C68E17] rounded-full flex items-center justify-center">
                                            <Check className="w-2.5 h-2.5 text-black" strokeWidth={4} />
                                        </div>
                                    )}
                                    <div className={`absolute inset-0 bg-black/20 transition-opacity ${isSelected ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`} />
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Footer Stats */}
            <div className="px-5 py-2 border-t border-[#222] bg-[#0f0f0f] rounded-b-xl">
                <div className="flex items-center justify-between text-[9px] font-archivo uppercase tracking-wider">
                    <span className="text-[#999]">{totalImages} images</span>
                    <span className="text-[#999]">{estimatedSize} MB</span>
                </div>
            </div>
        </div>
    );
}
