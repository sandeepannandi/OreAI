"use client";

import React from 'react';
import { UsersRound, Plus, Move, ArrowLeft } from 'lucide-react';

interface TeamEmptyStateProps {
    isAdmin: boolean;
    onCreateNew: () => void;
    onImport: () => void;
    onBack: () => void;
}

export const TeamEmptyState: React.FC<TeamEmptyStateProps> = ({ 
    isAdmin, 
    onCreateNew, 
    onImport, 
    onBack 
}) => {
    return (
        <div className="flex items-center justify-center w-full h-full bg-[#000] animate-in fade-in duration-700">
            <div className="text-center max-w-md mx-auto px-6">
                {/* Back Button */}
                <div className="flex justify-start mb-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-[#555] hover:text-white transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span className="font-archivo text-[10px] uppercase tracking-widest font-bold">Back to Personal</span>
                    </button>
                </div>

                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center">
                    <UsersRound className="w-8 h-8 text-[#555]" />
                </div>
                
                <h2 className="font-playfair text-2xl font-semibold text-white mb-2">Team Workspace</h2>
                <p className="font-archivo text-sm text-[#888] mb-8 leading-relaxed">
                    This team doesn't have any brands yet. Create a new brand or import one from your personal workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
                    {isAdmin ? (
                        <>
                            <button
                                onClick={onCreateNew}
                                className="w-full sm:w-auto flex items-center gap-2 px-6 py-2.5 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg font-archivo text-sm font-medium transition-colors border border-[#C68E17]/20"
                            >
                                <Plus className="w-4 h-4" />
                                Create New Brand
                            </button>
                            <button
                                onClick={onImport}
                                className="w-full sm:w-auto flex items-center gap-2 px-6 py-2.5 bg-[#1a1a1a] border border-[#333] text-white hover:bg-[#222] rounded-lg font-archivo text-sm font-medium transition-colors"
                            >
                                <Move className="w-4 h-4" />
                                Import from Personal
                            </button>
                        </>
                    ) : (
                        <div className="px-6 py-4 bg-[#111] border border-[#222] rounded-xl flex items-center gap-3">
                             <UsersRound className="w-4 h-4 text-[#C68E17]" />
                             <p className="font-archivo text-xs text-[#666]">
                                Ask a team admin to add brands to this workspace.
                             </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
