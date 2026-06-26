"use client";

import React, { useState } from "react";
import { User, Loader2 } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";

interface MoveToPersonalModalProps {
    open: boolean;
    onClose: () => void;
    brandId: string | null;
    onSuccess: () => void;
}

export default function MoveToPersonalModal({ open, onClose, brandId, onSuccess }: MoveToPersonalModalProps) {
    const [isMoving, setIsMoving] = useState(false);

    const handleMove = async () => {
        if (!brandId) return;

        try {
            setIsMoving(true);
            const { error: brandError } = await supabaseClient
                .from("brands")
                .update({ team_id: null })
                .eq("id", brandId);

            if (brandError) throw brandError;

            // Also clear team_id from associated assets
            await Promise.all([
                supabaseClient.from("brand_videos").update({ team_id: null }).eq("brand_id", brandId),
                supabaseClient.from("brand_images").update({ team_id: null }).eq("brand_id", brandId)
            ]);
            
            onSuccess();
            onClose();
        } catch (err) {
            console.error("Error moving brand to personal:", err);
        } finally {
            setIsMoving(false);
        }
    };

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
                className={`w-full max-w-md transform rounded-xl bg-white/98 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${
                    open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between pb-3">
                    <div>
                        <h2 className="font-playfair text-2xl font-semibold text-[#111]">
                            Move to Personal
                        </h2>
                        <p className="font-archivo text-sm text-[#555] mt-1 leading-relaxed">
                            Are you sure you want to move this brand back to your Personal Workspace? Team members will lose access.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-2">
                    

                    <div className="flex justify-end gap-3 font-archivo text-sm">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            disabled={isMoving}
                            onClick={handleMove}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-[0_8px_30px_rgba(0,0,0,0.15)] flex items-center gap-2 ${
                                !isMoving
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14]" 
                                    : "bg-[#f0f0f0] text-[#999] cursor-not-allowed"
                            }`}
                        >
                            {isMoving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Moving...</span>
                                </>
                            ) : (
                                "Confirm Move"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
