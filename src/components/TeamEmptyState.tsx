"use client";

import React from 'react';
import { UsersRound, Plus, Move, ArrowLeft, Import } from 'lucide-react';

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
        <div className="flex items-center justify-center w-full h-full bg-[#000]">
            <div className="text-center max-w-xl mx-auto px-6">
                {/* Back Button */}
                <div className="flex justify-start mb-12">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-[#555] hover:text-[#888] transition-colors duration-300"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="font-archivo text-xs font-semibold">Back to Personal</span>
                    </button>
                </div>

                <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-[#111] border border-[#222] flex items-center justify-center">
                    <UsersRound className="w-6 h-6 text-[#444]" />
                </div>
                
                <h2 className="font-playfair text-3xl font-semibold text-white mb-3">Team Workspace</h2>
                <p className="font-archivo text-sm text-[#888] mb-8 leading-relaxed max-w-lg mx-auto">
                    This team doesn't have any brands yet.<br/> Create a new brand or import one from your personal workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                    {isAdmin ? (
                        <>
                            <button
                                onClick={onCreateNew}
                                className="w-full sm:w-auto flex flex-col items-center justify-center gap-1.5 px-4 py-2.5 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg font-archivo text-sm font-medium transition-all duration-300"
                            >
                                <div className="flex items-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    <span>Create New Brand</span>
                                </div>
                            </button>
                            <button
                                onClick={onImport}
                                className="w-full sm:w-auto flex flex-col items-center justify-center gap-1.5 px-4 py-2.5 bg-[#111] border border-[#222] text-white hover:bg-[#1a1a1a] rounded-lg font-archivo text-sm font-medium transition-all duration-300"
                            >
                                <div className="flex items-center gap-2">
                                    <Import className="w-4 h-4" />
                                    <span>Import from Personal</span>
                                </div>
                            </button>
                        </>
                    ) : (
                        <div className="px-6 py-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl flex items-center gap-4">
                             <UsersRound className="w-4 h-4 text-[#C68E17]" />
                             <p className="font-archivo text-sm text-[#777]">
                                Ask a team admin to add brands to this workspace.
                             </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
