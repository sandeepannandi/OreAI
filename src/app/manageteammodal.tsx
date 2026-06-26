"use client";

import { useState, useEffect } from "react";
import { X, UserPlus, Users, Loader2, ChevronDown, Trash2, Mail, Copy, Check, Globe } from "lucide-react";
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
    currentUserId: string;
};

export default function ManageTeamModal({ open, onClose, teamId, teamName, currentUserId }: ManageTeamModalProps) {
    const [loading, setLoading] = useState(true);
    const [members, setMembers] = useState<Member[]>([]);
    const [invites, setInvites] = useState<Invite[]>([]);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Member");
    const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    // Invite Link Success State
    const [showInviteSuccess, setShowInviteSuccess] = useState(false);
    const [generatedLink, setGeneratedLink] = useState("");
    const [copied, setCopied] = useState(false);

    // Track which member dropdown is open
    const [openRoleDropdownId, setOpenRoleDropdownId] = useState<string | null>(null);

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
            setShowInviteSuccess(false);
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
                const data = await res.json();
                const link = `${window.location.origin}/join/${data.token}`;
                setGeneratedLink(link);
                setShowInviteSuccess(true);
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
                setOpenRoleDropdownId(null);
            }
        } catch (err) {
            console.error("Error updating role:", err);
        }
    };

    const handleRemoveMember = async (userId: string) => {
        // No confirmation alert as requested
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

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const currentUserRole = members.find(m => m.userId === currentUserId)?.role;
    const isAdmin = currentUserRole === 'Admin';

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
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            <div
                className={`w-full max-w-2xl transform p-6 rounded-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    } overflow-hidden flex flex-col max-h-[85vh]`}
            >
                {/* Header */}
                <div className="flex items-center justify-between pb-6 bg-white shrink-0">
                    <div className="flex items-center">
                        <div>
                            <h2 className="font-playfair text-xl font-semibold text-black leading-tight">Manage Members</h2>
                            <p className="font-archivo text-xs text-[#222]">{teamName}</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto no-scrollbar">
                    <AnimatePresence mode="wait">
                        {showInviteSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex flex-col items-center justify-center py-8 text-center"
                            >
                                <h3 className="font-playfair text-2xl font-bold text-black mb-2">Invite Sent!</h3>
                                <p className="font-archivo text-sm text-[#555] mb-8 max-w-xs">
                                    To invite the member to your team, share this direct invite link:
                                </p>
                                
                                <div className="w-full flex items-center gap-2 p-1.5 pl-4 rounded-xl border border-[#e1e1e1] bg-[#fafafa] mb-6">
                                    <span className="flex-1 font-archivo font-semibold text-xs text-[#333333] truncate text-left">{generatedLink}</span>
                                    <button 
                                        onClick={copyToClipboard}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-xs transition-all ${
                                            copied ? "bg-[#C68E17] text-white" : "bg-[#C68E17] text-white hover:bg-[#bf8716]"
                                        }`}
                                    >
                                        {copied ? "Copied" : "Copy Link"}
                                    </button>
                                </div>
                                
                                <button 
                                    onClick={() => setShowInviteSuccess(false)}
                                    className="font-archivo text-sm font-bold text-[#C68E17] hover:underline"
                                >
                                    Go back to members
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                {/* Invite Section */}
                                {isAdmin && (
                                    <div className="space-y-2">
                                        <h3 className="font-archivo text-xs font-medium text-[#888] flex items-center gap-2">
                                            Invite New Member
                                        </h3>
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <div className="flex-1 relative">
                                                <input
                                                    type="email"
                                                    placeholder="colleague@company.com"
                                                    value={inviteEmail}
                                                    onChange={(e) => setInviteEmail(e.target.value)}
                                                    className="w-full pl-4 pr-4 py-2 rounded-lg border border-[#e1e1e1] text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-all bg-[#fafafa]"
                                                />
                                            </div>
                                            <div className="relative min-w-[100px]">
                                                <button
                                                    onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                                                    className="w-full h-full flex items-center justify-between px-4 py-2 rounded-lg border border-[#e1e1e1] bg-[#fafafa] text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-all"
                                                >
                                                    {inviteRole}
                                                    <ChevronDown className={`w-4 h-4 text-[#666] transition-transform ${isRoleDropdownOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {isRoleDropdownOpen && (
                                                    <>
                                                        <div className="fixed inset-0 z-10" onClick={() => setIsRoleDropdownOpen(false)} />
                                                        <div
                                                            className="absolute top-full left-0 right-0 bg-white border border-[#e1e1e1] rounded-lg shadow-lg z-20 overflow-hidden p-1"
                                                        >
                                                            {["Member", "Admin"].map((role) => (
                                                                <button
                                                                    key={role}
                                                                    onClick={() => {
                                                                        setInviteRole(role);
                                                                        setIsRoleDropdownOpen(false);
                                                                    }}
                                                                    className="w-full px-4 py-1 rounded-lg text-left text-sm font-archivo text-black hover:bg-[#fff6e9] hover:text-[#C68E17] transition-colors"
                                                                >
                                                                    {role}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                            <button
                                                onClick={handleInvite}
                                                disabled={isSubmitting || !inviteEmail.trim()}
                                                className={`px-5 py-2 rounded-lg font-medium text-sm transition-all ${
                                                    isSubmitting || !inviteEmail.trim()
                                                        ? "bg-[#f0f0f0] text-[#aaa] cursor-not-allowed"
                                                        : "bg-[#C68E17] text-white hover:bg-[#b07d14]"
                                                } flex items-center justify-center gap-2`}
                                            >
                                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Invite"}
                                            </button>
                                        </div>
                                        {error && <p className="text-red-500 text-xs font-archivo pl-1">{error}</p>}
                                    </div>
                                )}

                                {/* Members List */}
                                <div className="space-y-2">
                                    <h3 className="font-archivo text-xs font-medium text-[#888] flex items-center gap-2">
                                         Current Members
                                    </h3>
                                    <div className="border border-[#eee] rounded-xl bg-white">
                                        {loading ? (
                                            <div className="py-8 flex flex-col items-center justify-center gap-3 text-[#aaa]">
                                                <Loader2 className="w-6 h-6 animate-spin" />
                                                <p className="text-xs font-archivo">Fetching members</p>
                                            </div>
                                        ) : members.length === 0 ? (
                                            <div className="py-8 flex flex-col items-center justify-center gap-2 text-[#aaa]">
                                                <Users className="w-8 h-8 opacity-20" />
                                                <p className="text-sm font-archivo">No members found</p>
                                            </div>
                                        ) : (
                                            <div className="divide-y divide-[#eee]">
                                                {members.map((member, index) => {
                                                    const getMemberImage = (m: Member) => {
                                                        if (m.role === 'Admin') return '/uploads/pfp.webp';
                                                        let hash = 0;
                                                        for (let i = 0; i < m.email.length; i++) {
                                                            hash = m.email.charCodeAt(i) + ((hash << 5) - hash);
                                                        }
                                                        const num = (Math.abs(hash) % 5) + 1;
                                                        return `/uploads/mem${num}.webp`;
                                                    };

                                                    return (
                                                        <div 
                                                            key={member.userId} 
                                                            className={`flex items-center justify-between p-3 bg-white ${
                                                                index === 0 ? 'rounded-t-xl' : ''
                                                            } ${
                                                                index === members.length - 1 ? 'rounded-b-xl' : ''
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#eee] flex items-center justify-center">
                                                                    <img src={getMemberImage(member)} alt="member" className="w-full h-full object-cover" />
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="font-archivo text-sm font-semibold text-black">{member.email}</span>
                                                                    <span className="font-archivo text-[10px] text-[#aaa] flex items-center gap-2">
                                                                        {member.userId === currentUserId && (
                                                                            <span className="text-[#C68E17] font-medium">You</span>
                                                                        )}
                                                                        {member.role}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="flex items-center gap-2">
                                                                {isAdmin && member.userId !== currentUserId && (
                                                                    <>
                                                                        <span className="font-archivo text-xs font-medium text-[#999] mr-1">Change to:</span>
                                                                        
                                                                        <div className="relative">
                                                                            <button
                                                                                onClick={() => setOpenRoleDropdownId(openRoleDropdownId === member.userId ? null : member.userId)}
                                                                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#e1e1e1] bg-white font-archivo text-xs font-semibold transition-all ${
                                                                                    member.role === 'Admin' ? 'text-[#C68E17]' : 'text-[#666]'
                                                                                }`}
                                                                            >
                                                                                {member.role}
                                                                                <ChevronDown className={`w-3 h-3 text-[#aaa] transition-transform ${openRoleDropdownId === member.userId ? "rotate-180" : ""}`} />
                                                                            </button>
                                                                            
                                                                            {openRoleDropdownId === member.userId && (
                                                                                <>
                                                                                    <div className="fixed inset-0 z-999" onClick={() => setOpenRoleDropdownId(null)} />
                                                                                    <div
                                                                                        className="absolute top-full right-0 min-w-[80px] bg-white border border-[#e1e1e1] rounded-lg shadow-xl z-20 overflow-hidden p-1"
                                                                                    >
                                                                                        {["Member", "Admin"].map((role) => (
                                                                                            <button
                                                                                                key={role}
                                                                                                onClick={() => handleUpdateRole(member.userId, role)}
                                                                                                className={`w-full px-3 py-1 rounded-md text-left text-[11px] font-archivo font-semibold transition-colors ${
                                                                                                    member.role === role 
                                                                                                        ? 'bg-[#C68E17]/10 text-[#C68E17]' 
                                                                                                        : 'text-black hover:bg-[#fafafa]'
                                                                                                }`}
                                                                                            >
                                                                                                {role}
                                                                                            </button>
                                                                                        ))}
                                                                                    </div>
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </>
                                                                )}

                                                                {isAdmin && member.userId !== currentUserId && (
                                                                    <button
                                                                        onClick={() => handleRemoveMember(member.userId)}
                                                                        className="p-2 text-[#ccc] hover:text-red-500 hover:bg-red-50 transition-colors rounded-lg ml-2"
                                                                    >
                                                                        <Trash2 className="w-4 h-4" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Pending Invites */}
                                {isAdmin && invites.length > 0 && (
                                    <div className="space-y-2">
                                        <h3 className="font-archivo text-xs font-medium text-[#888] flex items-center gap-2">
                                            Pending Invites
                                        </h3>
                                        <div className="border border-[#eee] rounded-xl overflow-hidden divide-y divide-[#eee]">
                                            {invites.map((invite) => (
                                                <div key={invite.id} className="flex items-center justify-between p-3 pl-4 group/invite">
                                                    <div className="flex items-center">
                                                        <div className="flex flex-col">
                                                            <span className="font-archivo text-sm font-medium text-black">{invite.email}</span>
                                                            <span className="font-archivo text-[10px] text-[#C68E17] font-semibold tracking-wider uppercase">{invite.role}</span>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => handleCancelInvite(invite.id)}
                                                        className="font-archivo text-xs text-red-500 hover:text-white hover:bg-red-500 font-semibold px-3 py-1.5 rounded-lg border border-red-500/20 transition-all duration-300"
                                                    >
                                                        Cancel Invite
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
