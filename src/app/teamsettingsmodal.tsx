"use client";

import { useState } from "react";
import { Loader2, Trash2, X, Building2 } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

interface TeamSettingsModalProps {
    open: boolean;
    onClose: () => void;
    teamId: string | null;
    initialName: string;
    onUpdate: (newName: string) => void;
}

export default function TeamSettingsModal({ open, onClose, teamId, initialName, onUpdate }: TeamSettingsModalProps) {
    const router = useRouter();
    const [name, setName] = useState(initialName);
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handleSave = async () => {
        if (!teamId) return;
        setLoading(true);
        try {
            const { error } = await supabaseClient
                .from("teams")
                .update({ name })
                .eq("id", teamId);

            if (error) throw error;
            onUpdate(name);
            onClose();
        } catch (err) {
            console.error("Error updating team name:", err);
            alert("Failed to update team settings.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!teamId) return;
        
        setDeleteLoading(true);
        try {
            const { error } = await supabaseClient
                .from("teams")
                .delete()
                .eq("id", teamId);

            if (error) throw error;

            router.push("/brand"); // Redirect to personal workspace
            router.refresh();
        } catch (err) {
            console.error("Error deleting team:", err);
            alert("Failed to delete team.");
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <div
            className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-200 ${open
                ? "pointer-events-auto opacity-100 backdrop-blur-sm"
                : "pointer-events-none opacity-0"
                } bg-black/40`}
            role="dialog"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`w-full max-w-md transform rounded-2xl bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    }`}
            >
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-playfair text-xl font-semibold text-[#111] flex items-center gap-2">
                        Team Settings
                    </h2>
                </div>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-xs font-semibold text-[#555] uppercase mb-2 font-archivo">Team Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-[#e1e1e1] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C68E17] font-archivo text-sm text-black"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button 
                            onClick={handleSave} 
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-[#C68E17] text-white rounded-lg hover:bg-[#b07d14] disabled:opacity-50 transition-colors font-archivo text-sm font-medium"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
                        </button>
                    </div>

                    <div className="pt-6 border-t border-[#f0f0f0]">
                        <h3 className="font-archivo text-xs font-semibold text-red-500 uppercase mb-2">Danger Zone</h3>
                        <p className="font-archivo text-sm text-[#555] mb-4">Permanently delete this team and all associated team data.</p>
                        <button
                            onClick={handleDelete}
                            disabled={deleteLoading}
                            className="flex items-center justify-start gap-2 px-4 py-2 bg-red-50 border border-red-200 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-archivo text-sm font-medium"
                        >
                            {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Trash2 className="w-4 h-4" /> Delete Team</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
