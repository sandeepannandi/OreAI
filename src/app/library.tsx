"use client";

import { X, Image as ImageIcon, Upload, Grid3x3 } from "lucide-react";

type LibraryProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function Library({ isOpen, onClose }: LibraryProps) {
    return (
        <div
            className={`fixed left-[320px] top-[100px] ml-4 w-[380px] h-[600px] max-h-[80vh] flex flex-col bg-[#0a0a0a] border border-[#222] rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] transition-all duration-300 ease-out z-[100] ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
                }`}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#222]">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#1a1a1a]">
                        <Grid3x3 className="w-4 h-4 text-[#C68E17]" />
                    </div>
                    <div>
                        <h2 className="font-playfair text-lg font-semibold text-white">Library</h2>
                        <p className="font-archivo text-xs text-[#666]">Brand visual assets</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors text-[#888] hover:text-white"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                {/* Empty State */}
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-4">
                        <ImageIcon className="w-8 h-8 text-[#444]" />
                    </div>
                    <h3 className="font-archivo text-sm font-semibold text-white mb-2">
                        No images yet
                    </h3>
                    <p className="font-archivo text-xs text-[#666] max-w-xs mb-6">
                        Images from your brand's website will appear here once extracted
                    </p>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] border border-[#333] rounded-lg transition-colors text-white text-sm font-archivo">
                        <Upload className="w-4 h-4" />
                        <span>Upload Custom Assets</span>
                    </button>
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
            <div className="px-6 py-3 border-t border-[#222] bg-[#0f0f0f]">
                <div className="flex items-center justify-between text-xs font-archivo">
                    <span className="text-[#666]">0 images</span>
                    <span className="text-[#666]">0 MB used</span>
                </div>
            </div>
        </div>
    );
}
