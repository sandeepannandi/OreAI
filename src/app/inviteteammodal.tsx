import { useState, useEffect } from "react";
import { Palette, Coins, ReceiptText, Library, ArrowLeft, ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type InviteTeamModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
};

export default function InviteTeamModal({ id, open, onClose }: InviteTeamModalProps) {
    const [step, setStep] = useState(1);
    const [teamName, setTeamName] = useState("");
    const [invitedMembers, setInvitedMembers] = useState<{ email: string; role: string; img: string }[]>([]);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Member");
    const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
    const [scaleCredits, setScaleCredits] = useState(500);
    const [teamId, setTeamId] = useState<string | null>(null);
    const [isCreatingTeam, setIsCreatingTeam] = useState(false);

    const creditOptions = [300, 500, 1000, 2000];
    const getPrice = (credits: number) => {
        if (credits === 300) return 59;
        if (credits === 500) return 100;
        if (credits === 1000) return 160;
        if (credits === 2000) return 280;
        return 100;
    };

    // Reset state when modal opens
    useEffect(() => {
        if (open) {
            setStep(1);
            setTeamName("");
            setInvitedMembers([]);
            setInviteEmail("");
            setInviteRole("Member");
            setIsRoleDropdownOpen(false);
            setScaleCredits(500);
            setTeamId(null);
            setIsCreatingTeam(false);
        }
    }, [open]);

    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleAddMember = () => {
        if (isValidEmail(inviteEmail) && !invitedMembers.find(m => m.email === inviteEmail)) {
            const nextImgNum = (invitedMembers.length % 5) + 1;
            setInvitedMembers([...invitedMembers, { 
                email: inviteEmail, 
                role: inviteRole, 
                img: `/uploads/mem${nextImgNum}.webp` 
            }]);
            setInviteEmail("");
        }
    };

    const handleRemoveMember = (email: string) => {
        setInvitedMembers(invitedMembers.filter(m => m.email !== email));
    };

    const features = [
        {
            title: "Shared brands & images",
            description: "Everyone works from the same brand sessions and assets.",
            icon: <Palette className="w-5 h-5 text-[#C68E17]" />,
            bg: "bg-[#fff6e9]"
        },
        {
            title: "Pooled credits",
            description: "One credit pool for the whole team, no per-seat limits.",
            icon: <Coins className="w-5 h-5 text-[#C68E17]" />,
            bg: "bg-[#fff6e9]"
        },
        {
            title: "Single invoice billing",
            description: "One invoice for the whole team, separate from personal account.",
            icon: <ReceiptText className="w-5 h-5 text-[#C68E17]" />,
            bg: "bg-[#fff6e9]"
        },
        {
            title: "Bring your existing brands",
            description: "Migrate your personal brands and assets to the team.",
            icon: <Library className="w-5 h-5 text-[#C68E17]" />,
            bg: "bg-[#fff6e9]"
        }
    ];

    const scaleFeatures = [
        ["Team access", "Collaborative workspaces"],
        ["Pooled team credits", "Bulk discounts on credits"],
        ["Single invoice billing", "No per-seat fees"]
    ];

    return (
        <div
            id={id}
            className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-200 ${open
                ? "pointer-events-auto opacity-100 backdrop-blur-sm"
                : "pointer-events-none opacity-0"
                } bg-black/40`}
            role="dialog"
            aria-modal="true"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`w-full ${step === 4 ? "max-w-3xl" : "max-w-lg"} transform rounded-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    } overflow-hidden`}
            >
                <div className="relative p-6 md:p-6">
                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="text-left mb-8">
                                    <h2 className="font-playfair text-2xl font-semibold text-black mb-2">
                                        Create a Team
                                    </h2>
                                    <p className="font-archivo text-sm text-[#888]">
                                        Work together on Ore with a shared workspace.
                                    </p>
                                </div>

                                <div className="space-y-6 mb-8">
                                    {features.map((feature, index) => (
                                        <div key={index} className="flex items-start gap-4">
                                            <div className={`${feature.bg} p-2.5 rounded-xl flex-shrink-0`}>
                                                {feature.icon}
                                            </div>
                                            <div className="space-y-0">
                                                <h3 className="font-archivo text-base font-semibold text-black">
                                                    {feature.title}
                                                </h3>
                                                <p className="font-archivo text-sm text-[#888] leading-relaxed">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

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
                                        onClick={() => setStep(2)}
                                        className="px-4 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                                    >
                                        Get Started
                                    </button>
                                </div>
                            </motion.div>
                        ) : step === 2 ? (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {/* Progress Indicator */}
                                <div className="flex justify-center gap-2 mb-8">
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex items-center gap-1 text-xs font-archivo text-[#666] hover:text-[#111] transition-colors mb-6"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    Back
                                </button>

                                <div className="text-left mb-8">
                                    <h2 className="font-playfair text-2xl font-semibold text-black mb-1">
                                        Name Your Team
                                    </h2>
                                    <p className="font-archivo text-sm text-[#888]">
                                        This is what your team members will see
                                    </p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="space-y-2">
                                        <label className="font-archivo text-sm font-medium text-black">
                                            Team name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Prime Studios"
                                            value={teamName}
                                            onChange={(e) => setTeamName(e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-[#e1e1e1] bg-white text-black font-archivo text-sm placeholder:text-[#aaa] focus:outline-none focus:border-[#C68E17] transition-colors"
                                            autoFocus
                                        />
                                    </div>
                                </div>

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
                                        disabled={!teamName.trim()}
                                        onClick={() => setStep(3)}
                                        className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-[0_8px_30px_rgba(0,0,0,0.15)] ${
                                            teamName.trim() 
                                                ? "bg-[#C68E17] text-white hover:bg-[#b07d14]" 
                                                : "bg-[#f0f0f0] text-[#999] cursor-not-allowed"
                                        }`}
                                    >
                                        Continue
                                    </button>
                                </div>
                            </motion.div>
                        ) : step === 3 ? (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {/* Progress Indicator */}
                                <div className="flex justify-center gap-2 mb-8">
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="flex items-center gap-1 text-xs font-archivo text-[#666] hover:text-[#111] transition-colors mb-6"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    Back
                                </button>

                                <div className="text-left mb-8">
                                    <h2 className="font-playfair text-2xl font-semibold text-black mb-1">
                                        Invite your team
                                    </h2>
                                    <p className="font-archivo text-sm text-[#888]">
                                        Add members to <span className="text-black font-semibold">{teamName || "your team"}</span>. They'll be invited once you complete the setup.
                                    </p>
                                </div>

                                <div className="space-y-4 mb-4">
                                    <div className="space-y-2">
                                        <label className="font-archivo text-sm font-medium text-black">
                                            Email address
                                        </label>
                                        <div className="flex gap-2 items-center">
                                            <input
                                                type="email"
                                                placeholder="colleague@company.com"
                                                value={inviteEmail}
                                                onChange={(e) => setInviteEmail(e.target.value)}
                                                className="flex-1 px-4 py-2 rounded-xl border border-[#e1e1e1] bg-white text-black font-archivo text-sm placeholder:text-[#aaa] focus:outline-none focus:border-[#C68E17] transition-colors"
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter") handleAddMember();
                                                }}
                                            />
                                            <div className="relative min-w-[120px]">
                                                <button
                                                    type="button"
                                                    onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                                                    className="w-full flex items-center justify-between px-4 py-2 rounded-xl border border-[#e1e1e1] bg-[#fdfdfd] text-black font-archivo text-sm focus:outline-none focus:border-[#C68E17] transition-all"
                                                >
                                                    {inviteRole}
                                                    <ChevronDown className={`w-4 h-4 text-[#666] transition-transform ${isRoleDropdownOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {isRoleDropdownOpen && (
                                                    <>
                                                        <div 
                                                            className="fixed inset-0 z-10" 
                                                            onClick={() => setIsRoleDropdownOpen(false)} 
                                                        />
                                                        <div
                                                            className="absolute top-full py-1 px-1 left-0 right-0 bg-white border border-[#e1e1e1] rounded-xl shadow-lg z-20 overflow-hidden"
                                                        >
                                                            {["Member", "Admin"].map((role) => (
                                                                <button
                                                                    key={role}
                                                                    type="button"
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
                                            </div>
                                            <button
                                                type="button"
                                                disabled={!isValidEmail(inviteEmail)}
                                                onClick={handleAddMember}
                                                className={`px-5 py-2 rounded-xl font-semibold text-sm transition-all ${
                                                    isValidEmail(inviteEmail)
                                                        ? "bg-[#C68E17] text-white hover:bg-[#b07d14]"
                                                        : "bg-[#f0f0f0] text-[#999] cursor-not-allowed"
                                                }`}
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Member List */}
                                <style>{`
                                    .hide-scrollbar::-webkit-scrollbar {
                                        display: none;
                                    }
                                    .hide-scrollbar {
                                        -ms-overflow-style: none;
                                        scrollbar-width: none;
                                    }
                                `}</style>
                                <div className="border border-dashed border-[#e1e1e1] rounded-xl min-h-[180px] mb-8 overflow-hidden flex flex-col">
                                    {invitedMembers.length === 0 ? (
                                        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                                            <div className="w-10 h-10 bg-[#f9f9f9] rounded-full flex items-center justify-center mb-2">
                                                <svg className="w-8 h-8 text-[#ccc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
                                                </svg>
                                            </div>
                                            <p className="font-archivo text-sm font-medium text-black mb-1">No members added yet</p>
                                            <p className="font-archivo text-xs text-[#aaa]">You can always invite members later from Team Settings</p>
                                        </div>
                                    ) : (
                                        <div className="flex-1 overflow-y-auto max-h-[180px] p-1 space-y-0 hide-scrollbar">
                                            {invitedMembers.map((member) => (
                                                <div key={member.email} className="flex items-center justify-between p-3 transition-all">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#eee]">
                                                            <img src={member.img} alt="member" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-archivo text-sm font-medium text-black">{member.email}</span>
                                                            <span className="font-archivo text-[10px] text-[#C68E17] font-semibold tracking-wider uppercase">{member.role}</span>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => handleRemoveMember(member.email)}
                                                        className="p-1.5 text-[#aaa] hover:text-red-500 hover:bg-red-100 transition-all rounded-full"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-end gap-3 font-archivo text-sm">
                                    <button
                                        type="button"
                                        onClick={() => setStep(4)}
                                        className="px-6 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex items-center gap-2"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </motion.div>
                        ) : step === 4 ? (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.2 }}
                                className="font-archivo"
                            >
                                {/* Progress Indicator */}
                                <div className="flex justify-center gap-2 mb-8">
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#e1e1e1]" />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(3)}
                                    className="flex items-center gap-1 text-xs font-archivo text-[#666] hover:text-[#111] transition-colors mb-6"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    Back
                                </button>

                                <div className="flex flex-col md:flex-row gap-8">
                                    <div className="flex-1 space-y-6">
                                        <div>
                                            <h2 className="font-playfair text-2xl font-bold text-black mb-2">Get a Scale plan</h2>
                                            <p className="text-[#888] text-sm leading-normal">
                                                Get lower per-credit rates for individuals, teams, and agencies with high-volume needs.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                                            {scaleFeatures.map((row, i) => (
                                                row.map((feature, j) => (
                                                    <div key={`${i}-${j}`} className="flex items-center gap-2">
                                                        <svg className="w-4 h-4 text-[#C68E17]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        <span className="text-sm text-[#444]">{feature}</span>
                                                    </div>
                                                ))
                                            ))}
                                        </div>
                                    </div>

                                    <div className="w-full md:w-[260px] space-y-8">
                                        <div className="space-y-1">
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-3xl font-bold text-black">${getPrice(scaleCredits)}</span>
                                                <span className="text-[#888] text-sm">/mo</span>
                                            </div>
                                            <p className="text-[#aaa] text-xs font-medium">Billed monthly</p>
                                        </div>

                                        <div className="space-y-4">
                                            <p className="text-sm font-semibold text-black">{scaleCredits} credits/mo</p>
                                            <div className="relative pt-1 pb-6">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max={creditOptions.length - 1}
                                                    step="1"
                                                    value={creditOptions.indexOf(scaleCredits)}
                                                    onChange={(e) => setScaleCredits(creditOptions[parseInt(e.target.value)])}
                                                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#C68E17] transition-all"
                                                    style={{
                                                        background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${(creditOptions.indexOf(scaleCredits) / (creditOptions.length - 1)) * 100}%, #f0f0f0 ${(creditOptions.indexOf(scaleCredits) / (creditOptions.length - 1)) * 100}%, #f0f0f0 100%)`
                                                    }}
                                                />
                                                <div className="flex justify-between mt-3 px-0.5">                                                    {creditOptions.map((opt) => (
                                                        <span 
                                                            key={opt} 
                                                            className={`text-xs font-medium transition-colors ${scaleCredits === opt ? "text-[#C68E17]" : "text-[#888]"}`}
                                                        >
                                                            {opt}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={onClose}
                                                className="w-full py-3 rounded-xl bg-[#C68E17] text-white font-semibold text-sm hover:bg-[#b07d14] transition-all shadow-[0_4px_24px_rgba(198,142,23,0.3)]"
                                            >
                                                Get Scale Plan
                                            </button>
                                            
                                            <button
                                                type="button"
                                                disabled={isCreatingTeam}
                                                onClick={async () => {
                                                    if (invitedMembers.length > 0) {
                                                        setIsCreatingTeam(true);
                                                        try {
                                                            const res = await fetch('/api/team', {
                                                                method: 'POST',
                                                                headers: { 'Content-Type': 'application/json' },
                                                                body: JSON.stringify({ name: teamName, invites: invitedMembers })
                                                            });
                                                            if (res.ok) {
                                                                const data = await res.json();
                                                                setTeamId(data.token || data.teamId);
                                                                setStep(5);
                                                            } else {
                                                                alert("Failed to arrange invites. Please try again.");
                                                            }
                                                        } catch (err) {
                                                            alert("Failed to connect to server. Please try again.");
                                                        } finally {
                                                            setIsCreatingTeam(false);
                                                        }
                                                    } else {
                                                        onClose();
                                                    }
                                                }}
                                                className="w-full py-3 rounded-xl border border-[#e1e1e1] text-black bg-white font-semibold text-sm hover:bg-[#f9f9f9] transition-all flex items-center justify-center gap-2"
                                            >
                                                {isCreatingTeam ? (
                                                    <><div className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" /> ...</>
                                                ) : invitedMembers.length > 0 ? "Skip & Generate Link" : "Skip"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="step5"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {/* Progress Indicator */}
                                <div className="flex justify-center gap-2 mb-8">
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                    <div className="h-1 w-12 rounded-full bg-[#C68E17]" />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(4)}
                                    className="flex items-center gap-1 text-xs font-archivo text-[#666] hover:text-[#111] transition-colors mb-6"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    Back
                                </button>

                                <div className="text-left mb-8">
                                    <h2 className="font-playfair text-2xl font-semibold text-black mb-1">
                                        Invite Link Ready
                                    </h2>
                                    <p className="font-archivo text-sm text-[#888]">
                                        Share this secure link with your team. Only the <strong className="text-black">{invitedMembers.length}</strong> people you added can join.
                                    </p>
                                </div>
                                
                                <div className="flex gap-2 items-center bg-[#fcfcfc] border border-[#e1e1e1] rounded-xl p-1 mb-8 shadow-sm">
                                    <div className="flex-1 overflow-x-auto whitespace-nowrap px-3 text-sm text-[#444] font-medium text-left scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                                        {typeof window !== 'undefined' ? window.location.origin : 'https://ore-ai.com'}/join/{teamId ?? id}
                                    </div>
                                    <button 
                                        type="button"
                                        onClick={(e) => {
                                            const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ore-ai.com';
                                            navigator.clipboard.writeText(`${baseUrl}/join/${teamId ?? id}`);
                                            const btn = e.currentTarget;
                                            btn.innerHTML = 'Copied!';
                                            btn.classList.replace('bg-white', 'bg-[#C68E17]/5');
                                            btn.classList.replace('text-black', 'text-[#C68E17]');
                                            setTimeout(() => {
                                                if(btn) {
                                                    btn.innerHTML = 'Copy';
                                                    btn.classList.replace('bg-[#C68E17]/5', 'bg-white');
                                                    btn.classList.replace('text-[#C68E17]', 'text-black');
                                                }
                                            }, 2000);
                                        }}
                                        className="px-4 py-2 bg-white border border-[#e1e1e1] hover:bg-[#f5f5f5] transition-all rounded-lg font-semibold text-xs text-black whitespace-nowrap shadow-[0_2px_10px_rgba(0,0,0,0.05)] w-20 text-center"
                                    >
                                        Copy
                                    </button>
                                </div>

                                <div className="flex justify-end gap-3 font-archivo text-sm">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="px-6 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                                    >
                                        Done
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
