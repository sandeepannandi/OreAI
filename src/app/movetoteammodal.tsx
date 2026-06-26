"use client";

import React, { useState } from "react";
import { UsersRound, ChevronDown, Check } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";

interface MoveToTeamModalProps {
    open: boolean;
    onClose: () => void;
    brandId: string | null;
    userTeams: Array<{ id: string; name: string }>;
    onSuccess: () => void;
}

export default function MoveToTeamModal({ open, onClose, brandId, userTeams, onSuccess }: MoveToTeamModalProps) {
    const [isMoving, setIsMoving] = useState(false);
    const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleMove = async () => {
        if (!brandId || !selectedTeamId) return;

        try {
            setIsMoving(true);
            const { error: brandError } = await supabaseClient
                .from("brands")
                .update({ team_id: selectedTeamId })
                .eq("id", brandId);

            if (brandError) throw brandError;

            // Also set team_id for associated assets
            await Promise.all([
                supabaseClient.from("brand_videos").update({ team_id: selectedTeamId }).eq("brand_id", brandId),
                supabaseClient.from("brand_images").update({ team_id: selectedTeamId }).eq("brand_id", brandId)
            ]);
            
            onSuccess();
            onClose();
        } catch (err) {
            console.error("Error moving brand to team:", err);
        } finally {
            setIsMoving(false);
        }
    };

    const selectedTeam = userTeams.find(t => t.id === selectedTeamId);

    return (
        <div 
            className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-200 ${
                open ? "pointer-events-auto opacity-100 backdrop-blur-sm" : "pointer-events-none opacity-0"
            } bg-black/40`}
            role="dialog"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div 
                className={`w-full max-w-xl transform rounded-xl bg-white/98 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 overflow-visible ${
                    open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between px-6 pt-5 pb-3">
                    <div>
                        <h2 className="font-playfair text-2xl font-semibold text-[#111]">
                            Move Workspace
                        </h2>
                        <p className="font-archivo text-sm text-[#555] mt-1 leading-relaxed max-w-md">
                            Select a Team Workspace to transfer this brand into. Your team members will gain immediate access to these assets.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-6 pt-2">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="font-archivo text-sm font-medium text-black">
                                Select Destination Team
                            </label>
                            
                            {userTeams.length === 0 ? (
                                <div className="w-full px-4 py-3 rounded-xl border border-[#e1e1e1] bg-[#f9f9f9] text-[#777] font-archivo text-sm">
                                    You don't have any teams to move this into.
                                </div>
                            ) : (
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="w-full flex items-center justify-between px-4 py-2 rounded-xl border border-[#e1e1e1] bg-white text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-colors"
                                    >
                                        <div className="flex items-center gap-2">
                                            <UsersRound className="w-4 h-4 text-[#888]" />
                                            {selectedTeam ? selectedTeam.name : <span className="text-[#888]">Choose a team...</span>}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 text-[#888] transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    {isDropdownOpen && (
                                        <>
                                            <div 
                                                className="fixed inset-0 z-40"
                                                onClick={() => setIsDropdownOpen(false)}
                                            />
                                            <div className="absolute top-full left-0 w-full bg-white border border-[#e1e1e1] rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] p-1 z-50 overflow-hidden">
                                                <div className="max-h-60 overflow-y-auto scrollbar-hidden">
                                                    {userTeams.map((team) => (
                                                        <button
                                                            key={team.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setSelectedTeamId(team.id);
                                                                setIsDropdownOpen(false);
                                                            }}
                                                            className={`w-full rounded-lg flex items-center justify-between px-3 py-1.5 font-archivo text-sm transition-colors text-left ${
                                                                selectedTeamId === team.id ? "bg-[#f5f5f5] text-black" : "text-[#444] hover:bg-[#fafafa]"
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <UsersRound className={`w-4 h-4 ${selectedTeamId === team.id ? "text-[#C68E17]" : "text-[#888]"}`} />
                                                                <span className="font-medium">{team.name}</span>
                                                            </div>
                                                            {selectedTeamId === team.id && (
                                                                <Check className="w-4 h-4 text-[#C68E17]" />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 font-archivo text-sm">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            disabled={!selectedTeamId || isMoving}
                            onClick={handleMove}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-[0_8px_30px_rgba(0,0,0,0.15)] flex items-center gap-2 ${
                                selectedTeamId && !isMoving
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14]" 
                                    : "bg-[#f0f0f0] text-[#999] cursor-not-allowed"
                            }`}
                        >
                            {isMoving ? "Transferring..." : "Move to Team"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
