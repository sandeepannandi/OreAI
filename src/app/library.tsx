"use client";

import { X, Image as ImageIcon, Upload, Grid3x3 } from "lucide-react";

type LibraryProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function Library({ isOpen, onClose }: LibraryProps) {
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
            <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                {/* Empty State */}
                <div className="flex flex-col items-center justify-center h-full text-center py-8">
                    <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-4">
                        <ImageIcon className="w-6 h-6 text-[#555]" />
                    </div>
                    <h3 className="font-archivo text-sm font-semibold text-[#fff] mb-2">
                        No images yet
                    </h3>
                    <p className="font-archivo text-[12px] text-[#666] max-w-[180px]">
                        Images from your brand's website will appear here once extracted
                    </p>
                </div>

                {/* Future: Image Grid */}
                {/* 
                    <div className="grid grid-cols-2 gap-3">
                        {images.map((img) => (
                            <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-[#222] hover:border-[#C68E17]/30 transition-colors cursor-pointer group">
                                <img src={img.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            </div>
                        ))}
                    </div>
                    */}
            </div>

            {/* Footer Stats */}
            <div className="px-5 py-2 border-t border-[#222] bg-[#0f0f0f] rounded-b-xl">
                <div className="flex items-center justify-between text-[9px] font-archivo uppercase tracking-wider">
                    <span className="text-[#999]">0 images</span>
                    <span className="text-[#999]">0 MB</span>
                </div>
            </div>
        </div>
    );
}
