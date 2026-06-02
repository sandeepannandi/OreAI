"use client";

import React from 'react';
import { Plus, ArrowLeft, Import } from 'lucide-react';
import Image from 'next/image';

interface TeamEmptyStateProps {
    isAdmin: boolean;
    onCreateNew: () => void;
    onImport: () => void;
    onBack: () => void;
}

function DottedPattern() {
    return (
        <div className="absolute inset-x-0 bottom-0 h-[450px] pointer-events-none overflow-hidden">
            {/* The Dots: 2.5px circles, 14px spacing, early fade */}
            <div 
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(to top, #C68E17 0%, rgba(198, 142, 23, 0.4) 15%, transparent 55%)',
                    maskImage: 'radial-gradient(circle at center, black 1.5px, transparent 1.35px)',
                    maskSize: '14px 14px',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 1.5px, transparent 1.35px)',
                    WebkitMaskSize: '14px 14px'
                }}
            />
            
            {/* Bottom-most highlight line */}
            <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C68E17]/40 to-transparent" />
        </div>
    );
}

export const TeamEmptyState: React.FC<TeamEmptyStateProps> = ({ 
    isAdmin, 
    onCreateNew, 
    onImport, 
    onBack 
}) => {
    return (
        <div className="relative flex items-start justify-center w-full h-full bg-white overflow-hidden">
            <DottedPattern />

            {/* Back Button - Top Left */}
            <div className="absolute top-8 left-8 z-20">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-black/5 transition-all duration-300 group"
                    aria-label="Go back to Personal"
                >
                    <ArrowLeft className="w-4 h-4 text-black/60 group-hover:text-black transition-colors" />
                    <span className="text-sm font-archivo font-medium text-black/60 group-hover:text-black transition-colors">Back to Personal</span>
                </button>
            </div>

            <div className="text-center max-w-xl mx-auto px-6 pt-[18vh] relative z-10">
                <div className="mb-8 flex justify-center">
                    <Image
                        src="/icon2.webp"
                        alt="Ore logo"
                        width={48}
                        height={48}
                        priority
                    />
                </div>
                
                <h2 className="font-playfair text-3xl font-semibold text-black mb-3">Team Workspace</h2>
                <p className="font-archivo text-sm text-black/50 mb-8 leading-relaxed max-w-lg mx-auto">
                    This team doesn't have any brands yet.<br/> Create a new brand or import one from your personal workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                    {isAdmin ? (
                        <>
                            <button
                                onClick={onCreateNew}
                                className="w-full sm:w-auto flex flex-col items-center justify-center gap-1.5 px-6 py-2.5 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg font-archivo text-sm font-medium transition-all duration-300 shadow-sm"
                            >
                                <div className="flex items-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    <span>Create New Brand</span>
                                </div>
                            </button>
                            <button
                                onClick={onImport}
                                className="w-full sm:w-auto flex flex-col items-center justify-center gap-1.5 px-6 py-2.5 bg-white border border-black/10 text-black/80 hover:bg-black/5 rounded-lg font-archivo text-sm font-medium transition-all duration-300 shadow-sm"
                            >
                                <div className="flex items-center gap-2">
                                    <Import className="w-4 h-4" />
                                    <span>Import from Personal</span>
                                </div>
                            </button>
                        </>
                    ) : (
                        <div className="px-6 py-3 bg-black/[0.02] border border-black/10 rounded-xl flex items-center gap-4">
                             <div className="w-8 h-8 rounded-full bg-[#C68E17]/10 flex items-center justify-center">
                                <Plus className="w-4 h-4 text-[#C68E17]" />
                             </div>
                             <p className="font-archivo text-sm text-black/60 text-left">
                                Ask a team admin to add brands to this workspace.
                             </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
