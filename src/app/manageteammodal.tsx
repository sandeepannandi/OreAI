"use client";

import { useState, useEffect } from "react";
import { X, UserPlus, Users, Loader2, ChevronDown, Trash2, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Member = {
    userId: string;
    email: string;
    role: string;
};

type Invite = {
    id: string;
    email: string;
    role: string;
    status: string;
};

type ManageTeamModalProps = {
    open: boolean;
    onClose: () => void;
    teamId: string;
    teamName: string;
};

export default function ManageTeamModal({ open, onClose, teamId, teamName }: ManageTeamModalProps) {
    const [loading, setLoading] = useState(true);
    const [members, setMembers] = useState<Member[]>([]);
    const [invites, setInvites] = useState<Invite[]>([]);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Member");
    const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/team/members?teamId=${teamId}`);
            if (res.ok) {
                const data = await res.json();
                setMembers(data.members);
                setInvites(data.invites);
            }
        } catch (err) {
            console.error("Error fetching members:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (open && teamId) {
            fetchMembers();
            setError(null);
            setInviteEmail("");
        }
    }, [open, teamId]);

    const handleInvite = async () => {
        if (!inviteEmail.trim()) return;
        setIsSubmitting(true);
        setError(null);
        try {
            const res = await fetch('/api/team/members', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ teamId, email: inviteEmail, role: inviteRole })
            });
            if (res.ok) {
                setInviteEmail("");
                fetchMembers();
            } else {
                const errText = await res.text();
                setError(errText);
            }
        } catch (err) {
            setError("Failed to send invite");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdateRole = async (targetUserId: string, newRole: string) => {
        try {
            const res = await fetch('/api/team/members', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ teamId, targetUserId, newRole })
            });
            if (res.ok) {
                fetchMembers();
            }
        } catch (err) {
            console.error("Error updating role:", err);
        }
    };

    const handleRemoveMember = async (userId: string) => {
        if (!confirm("Are you sure you want to remove this member?")) return;
        try {
            const res = await fetch(`/api/team/members?teamId=${teamId}&userId=${userId}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                fetchMembers();
            }
        } catch (err) {
            console.error("Error removing member:", err);
        }
    };

    const handleCancelInvite = async (inviteId: string) => {
        try {
            const res = await fetch(`/api/team/members?teamId=${teamId}&inviteId=${inviteId}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                fetchMembers();
            }
        } catch (err) {
            console.error("Error cancelling invite:", err);
        }
    };

    return (
        <div
            className={`fixed inset-0 z-[110] flex items-center justify-center px-4 transition-all duration-200 ${open
                ? "pointer-events-auto opacity-100 backdrop-blur-sm"
                : "pointer-events-none opacity-0"
                } bg-black/40`}
            role="dialog"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`w-full max-w-2xl transform rounded-2xl p-6 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    } overflow-hidden flex flex-col max-h-[90vh]`}
            >
                {/* Header */}
                <div className="flex items-center justify-between bg-white shrink-0 pb-6">
                    <div className="flex items-center">
                        <div>
                            <h2 className="font-playfair text-xl font-semibold text-black leading-tight">Manage Members</h2>
                            <p className="font-archivo text-xs text-[#222]">{teamName}</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-hide">
                    {/* Invite Section */}
                    <div className="space-y-2">
                        <h3 className="font-archivo text-sm font-medium text-black flex items-center gap-2">
                            <UserPlus className="w-4 h-4 text-black"/>Invite New Member
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1 relative">
                                <input
                                    type="email"
                                    placeholder="colleague@company.com"
                                    value={inviteEmail}
                                    onChange={(e) => setInviteEmail(e.target.value)}
                                    className="w-full pl-4 pr-4 py-2 rounded-lg border border-[#e1e1e1] text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-all"
                                />
                            </div>
                            <div className="relative min-w-[100px]">
                                <button
                                    onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                                    className="w-full flex items-center justify-between px-4 py-2 rounded-lg border border-[#e1e1e1] bg-[#fdfdfd] text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-all"
                                >
                                    {inviteRole}
                                    <ChevronDown className={`w-4 h-4 text-[#666] transition-transform ${isRoleDropdownOpen ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence>
                                    {isRoleDropdownOpen && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setIsRoleDropdownOpen(false)} />
                                            <div className="absolute top-full py-1 px-1 left-0 right-0 bg-white border border-[#e1e1e1] rounded-lg shadow-sm z-20 overflow-hidden">
                                                {["Member", "Admin"].map((role) => (
                                                    <button
                                                        key={role}
                                                        onClick={() => {
                                                            setInviteRole(role);
                                                            setIsRoleDropdownOpen(false);
                                                        }}
                                                        className="w-full px-4 py-1.5 rounded-lg text-left text-sm font-archivo text-black hover:bg-[#fff6e9] hover:text-[#C68E17] transition-colors"
                                                    >
                                                        {role}
                                                    </button>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                            <button
                                onClick={handleInvite}
                                disabled={isSubmitting || !inviteEmail.trim()}
                                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                                    isSubmitting || !inviteEmail.trim()
                                        ? "bg-[#f0f0f0] text-[#aaa] cursor-not-allowed"
                                        : "bg-[#C68E17] text-white hover:bg-[#b07d14]"
                                } flex items-center justify-center gap-2 min-w-[80px]`}
                            >
                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Invite"}
                            </button>
                        </div>
                        {error && <p className="text-red-500 text-xs font-archivo">{error}</p>}
                    </div>

                    {/* Members List */}
                    <div className="space-y-2 py-5">
                        <h3 className="font-archivo text-sm font-medium text-black flex items-center">
                             Current Members
                        </h3>
                        <div className="border border-[#eee] rounded-xl overflow-hidden">
                            {loading ? (
                                <div className="py-12 flex flex-col items-center justify-center gap-3 text-[#aaa]">
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    <p className="text-xs font-archivo">Fetching members</p>
                                </div>
                            ) : members.length === 0 ? (
                                <div className="py-12 flex flex-col items-center justify-center gap-2 text-[#aaa]">
                                    <Users className="w-8 h-8 opacity-20" />
                                    <p className="text-sm font-archivo">No members found</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-[#eee]">
                                    {members.map((member) => (
                                        <div key={member.userId} className="flex items-center justify-between p-3 bg-white">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-[#f0f0f0] flex items-center justify-center font-archivo font-bold text-[#666]">
                                                    {member.email[0].toUpperCase()}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-archivo text-sm font-semibold text-black">{member.email}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <select
                                                    value={member.role}
                                                    onChange={(e) => handleUpdateRole(member.userId, e.target.value)}
                                                    className="bg-transparent font-archivo text-xs font-bold text-[#C68E17] uppercase tracking-wider focus:outline-none cursor-pointer p-1"
                                                >
                                                    <option value="Admin">Admin</option>
                                                    <option value="Member">Member</option>
                                                </select>
                                                <button
                                                    onClick={() => handleRemoveMember(member.userId)}
                                                    className="p-2 text-[#ccc] hover:text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Pending Invites */}
                    {invites.length > 0 && (
                        <div className="space-y-2 pb-0">
                            <h3 className="font-archivo text-sm font-medium text-[#888] flex items-center">
                                Pending Invites
                            </h3>
                            <div className="border border-[#eee] rounded-xl overflow-hidden divide-y divide-[#eee]">
                                {invites.map((invite) => (
                                    <div key={invite.id} className="flex items-center justify-between p-3 pl-4 bg-[#fcfcfc]">
                                        <div className="flex items-center opacity-60">
                                            <div className="flex flex-col">
                                                <span className="font-archivo text-sm font-medium text-black">{invite.email}</span>
                                                <span className="font-archivo text-[10px] text-[#C68E17] font-semibold tracking-wider uppercase">{invite.role}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleCancelInvite(invite.id)}
                                            className="font-archivo text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
