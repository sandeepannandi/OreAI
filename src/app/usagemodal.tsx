"use client";

import { useEffect, useState } from "react";
import { Zap, Image as ImageIcon, Video, Calendar } from "lucide-react";

interface UsageModalProps {
    isOpen: boolean;
    onClose: () => void;
    credits: number;
    maxCredits?: number;
    assetsCount?: number;
    maxAssets?: number;
    resetDate?: string;
    teamId?: string | null;
    isAdmin?: boolean;
}

export default function UsageModal({ 
    isOpen, 
    onClose, 
    credits, 
    maxCredits = 100,
    assetsCount = 0,
    maxAssets = 100,
    resetDate = "Oct 1, 2024",
    teamId = null,
    isAdmin = false
}: UsageModalProps) {
    const [isRendered, setIsRendered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [memberUsage, setMemberUsage] = useState<Array<{ user_id: string; name: string; credits_spent: number }>>([]);
    const [isLoadingUsage, setIsLoadingUsage] = useState(false);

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
        if (isOpen && teamId && isAdmin) {
            const fetchMemberUsage = async () => {
                try {
                    setIsLoadingUsage(true);
                    const response = await fetch(`/api/team/usage/${teamId}`);
                    if (response.ok) {
                        const data = await response.json();
                        setMemberUsage(data);
                    }
                } catch (error) {
                    console.error("Error fetching team usage:", error);
                } finally {
                    setIsLoadingUsage(false);
                }
            };
            fetchMemberUsage();
        }
    }, [isOpen, teamId, isAdmin]);

    if (!isRendered) return null;

    const usedCredits = Math.max(0, maxCredits - credits);
    const creditUsagePercentage = Math.min(100, Math.max(0, (usedCredits / maxCredits) * 100));
    const assetUsagePercentage = Math.min(100, Math.max(0, (assetsCount / maxAssets) * 100));

    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-all duration-300 ${
                isVisible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`relative w-full max-w-xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${
                    isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-playfair text-2xl font-semibold text-black">
                                Usage & Limits
                            </h2>
                        </div>
                        <p className="font-archivo text-sm text-[#888]">
                            Monitor your consumption across credits and assets.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-8">
                    {/* Credits Progress */}
                    <div>
                        <div className="flex items-end justify-between mb-3">
                            <div>
                                <span className="text-3xl font-archivo font-bold text-black">{credits}</span>
                                <span className="text-sm font-archivo text-[#666] ml-2">credits remaining</span>
                            </div>
                            <div className="text-sm font-archivo font-medium text-[#444]">
                                {usedCredits} / {maxCredits} used
                            </div>
                        </div>
                        
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-[#C68E17] transition-all duration-1000 ease-out rounded-full"
                                style={{ width: `${creditUsagePercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Assets Progress */}
                    <div>
                        <div className="flex items-end justify-between mb-3">
                            <div>
                                <span className="text-3xl font-archivo font-bold text-black">{Math.max(0, maxAssets - assetsCount)}</span>
                                <span className="text-sm font-archivo text-[#666] ml-2">assets remaining</span>
                            </div>
                            <div className="text-sm font-archivo font-medium text-[#444]">
                                {assetsCount} / {maxAssets} generated
                            </div>
                        </div>
                        
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-[#C68E17] transition-all duration-1000 delay-300 ease-out rounded-full"
                                style={{ width: `${assetUsagePercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-4 bg-gray-50 rounded-xl p-5 border border-gray-200">
                        
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <Zap className="w-4 h-4 text-black" />
                                <span>Credits Used</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{usedCredits} Credits</span>
                        </div>

                        <div className="h-[1px] w-full bg-gray-200" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <ImageIcon className="w-4 h-4 text-black" />
                                <span>Asset Generated</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{assetsCount} Assets</span>
                        </div>

                        <div className="h-[1px] w-full bg-gray-200" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-700 text-sm font-archivo">
                                <Calendar className="w-4 h-4 text-black" />
                                <span>Cycle Resets</span>
                            </div>
                            <span className="text-black text-sm font-semibold">{resetDate || "End of Month"}</span>
                        </div>
                    </div>

                    {/* Team Member Breakdown (Admin Only) */}
                    {teamId && isAdmin && (
                        <div className="mt-8 space-y-4">
                            <h3 className="font-playfair text-lg font-semibold text-black">Member Activity</h3>
                            {isLoadingUsage ? (
                                <div className="flex items-center justify-center py-8">
                                    <div className="w-6 h-6 border-2 border-[#C68E17] border-t-transparent rounded-full animate-spin" />
                                </div>
                            ) : memberUsage.length > 0 ? (
                                <div className="grid gap-4">
                                    {memberUsage.map((m) => (
                                        <div key={m.user_id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-[#C68E17]">
                                                        {m.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold text-black">{m.name}</div>
                                                        <div className="text-[10px] text-gray-400 font-archivo">Team Contributor</div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm font-bold text-black">{m.credits_spent}</div>
                                                    <div className="text-[10px] text-gray-400 font-archivo">credits used</div>
                                                </div>
                                            </div>
                                            <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-[#C68E17] rounded-full"
                                                    style={{ width: `${Math.min(100, (m.credits_spent / (maxCredits - credits || 1)) * 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-6 border border-dashed border-gray-200 rounded-xl">
                                    <p className="text-sm text-gray-400 font-archivo">No team usage recorded this cycle.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
