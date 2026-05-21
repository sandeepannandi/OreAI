import { X, ArrowUp, User, UserRound, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { supabaseClient } from "@/lib/supabaseClient";

type ConsultSidePanelProps = {
    open: boolean;
    onClose: () => void;
    brandData: any;
    workspaceUrl?: string;
    onCreditUpdate?: () => void;
    teamId?: string | null;
};

export default function ConsultSidePanel({ open, onClose, brandData, workspaceUrl, onCreditUpdate, teamId }: ConsultSidePanelProps) {
    const [input, setInput] = useState("");
    const [processingStep, setProcessingStep] = useState<"idle" | "thinking" | "attributing" | "analyzing">("idle");

    const formatUrl = (url?: string) => {
        if (!url) return "";
        return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    };

    const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string; isNew?: boolean }>>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load chat history when brandData.id changes
    useEffect(() => {
        if (!brandData?.id || !open) return;

        const loadHistory = async () => {
            const { data, error } = await supabaseClient
                .from('chat_history')
                .select('role, content')
                .eq('brand_id', brandData.id)
                .order('created_at', { ascending: true })
                .limit(50);

            if (error) {
                console.error("[Consult] Error loading history:", error);
                return;
            }

            if (data && data.length > 0) {
                setMessages(data as any);
            } else {
                setMessages([]);
            }
        };

        loadHistory();
    }, [brandData?.id, open]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages, processingStep]);

    const handleSend = async () => {
        if (!input.trim()) return;

        // Add user message
        const userMsg = input;
        setMessages(prev => [...prev, { role: "user", content: userMsg }]);
        setInput("");

        // Start processing sequence
        setProcessingStep("thinking");

        try {
            // 1. Get the session token
            const { data: { session } } = await supabaseClient.auth.getSession();
            const token = session?.access_token;

            // 2. Kick off the API call immediately
            const apiCall = fetch("/api/consult", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token ? `Bearer ${token}` : ""
                },
                body: JSON.stringify({
                    messages: [...messages, { role: "user", content: userMsg }],
                    brand_id: brandData?.id,
                    team_id: teamId || null
                })
            });

            // 3. Play the mandatory animation sequence (3 steps, 4.5s total)
            await new Promise(resolve => setTimeout(resolve, 1500));
            setProcessingStep("attributing");

            await new Promise(resolve => setTimeout(resolve, 1500));
            setProcessingStep("analyzing");

            await new Promise(resolve => setTimeout(resolve, 1500));

            // 4. Wait for API response
            const response = await apiCall;

            if (!response.ok) {
                throw new Error("Failed to consult");
            }

            const data = await response.json();
            const assistantMessage = data.content || "";

            // 5. Update UI
            setProcessingStep("idle");
            setMessages(prev => [...prev, {
                role: "assistant",
                content: assistantMessage,
                isNew: true
            }]);

            // Refresh credits on dashboard
            onCreditUpdate?.();

        } catch (error) {
            console.error("Consult Error:", error);
            setProcessingStep("idle");
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "I'm having a little trouble accessing my memory right now. Please try again.",
                isNew: true
            }]);
        }
    };

    const getStatusText = () => {
        switch (processingStep) {
            case "thinking": return "Thinking";
            case "attributing": return "Attributing";
            case "analyzing": return "Analyzing";
            default: return "";
        }
    };

    return (
        <>
            <style jsx global>{`
                @keyframes shimmer {
                    0% { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                .text-shimmer {
                    background: linear-gradient(
                        90deg,
                        #666 0%,
                        #666 40%,
                        #fff 50%,
                        #666 60%,
                        #666 100%
                    );
                    background-size: 200% auto;
                    color: transparent;
                    -webkit-background-clip: text;
                    background-clip: text;
                    animation: shimmer 3s linear infinite;
                }
            `}</style>

            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            />

            {/* Side Panel */}
            <div
                className={`fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-[#0a0a0a] border-l-1 border-[#222] shadow-[-20px_0_40px_rgba(0,0,0,0.5)] transform transition-transform duration-300 ease-out flex flex-col ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between px-5 py-3">
                        <div className="flex items-center gap-2">
                            <div>
                                <h3 className="font-archivo font-normal text-sm text-white">Brand Consultant</h3>
                            </div>
                        </div>

                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center px-0 -mt-0">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="mb-3"
                                >
                                    <div className="w-16 h-16 flex items-center justify-center relative overflow-hidden group">
                                        <div className="absolute inset-0 transition-opacity" />
                                        <Image src="/icon.webp" alt="Ore" width={36} height={36} style={{ opacity: 0.8 }} />
                                    </div>
                                </motion.div>
                                <motion.div
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                >
                                    <h4 className="text-white font-archivo text-lg mb-1">Consult with Ore</h4>
                                    <p className="text-[#666] font-archivo text-sm max-w-[300px] leading-relaxed">
                                        I have context about <span className="text-[#c68e17]">{formatUrl(workspaceUrl) || "your brand"}</span>. Ask me anything to get started.
                                    </p>
                                </motion.div>
                            </div>
                        ) : (
                            messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    {msg.role === "assistant" && (
                                        <div className="rounded-md overflow-hidden flex-shrink-0 mt-0 relative">
                                            <Image src="/icon.webp" alt="Ore" width={26} height={26} className="object-cover" />
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.2px] font-archivo leading-relaxed break-words break-all whitespace-pre-wrap ${msg.role === "user"
                                            ? "bg-[#C68E17] text-white"
                                            : "bg-[#1a1a1a] border border-[#333] text-[#ccc]"
                                            }`}
                                    >
                                        {msg.content.split(/(###[^\n]+|\*\*[^*]+\*\*|[\s\n]*---[\s\n]*|^[ \t]*[-*][ \t]+[^\n]+)/gm).map((part, i) => {
                                            if (!part) return null;
                                            if (part.includes('---')) return <div key={i} className="h-4" />;

                                            if (part.startsWith('###')) {
                                                const cleanHeader = part.slice(3).replace(/\*\*/g, '').trim();
                                                return <h2 key={i} className="text-base font-bold mt-2">{cleanHeader}</h2>;
                                            }
                                            if (part.startsWith('**') && part.endsWith('**')) {
                                                return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
                                            }
                                            const trimmed = part.trim();
                                            if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                                                const bulletContent = trimmed.slice(2).trim();
                                                return (
                                                    <div key={i} className="flex gap-2 items-start group/bullet">
                                                        <div className="w-1 h-1 rounded-full bg-[#fff] mt-[7px] flex-shrink-0" />
                                                        <div className="flex-1">
                                                            {bulletContent.split(/(\*\*[^*]+\*\*)/g).map((subPart, si) => {
                                                                if (subPart.startsWith('**') && subPart.endsWith('**')) {
                                                                    return <strong key={si} className="font-semibold">{subPart.slice(2, -2)}</strong>;
                                                                }
                                                                return subPart;
                                                            })}
                                                        </div>
                                                    </div>
                                                );
                                            }
                                            return part;
                                        })}
                                    </div>

                                    {msg.role === "user" && (
                                        <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mt-0 relative">
                                            <Image src="/uploads/pfp.webp" alt="User" fill className="object-cover" />
                                        </div>
                                    )}
                                </motion.div>
                            ))
                        )}

                        {/* Processing Status Indicator */}
                        <AnimatePresence mode="wait">
                            {processingStep !== "idle" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="rounded-md overflow-hidden flex-shrink-0 relative">
                                        <Image src="/icon.webp" alt="Ore" width={26} height={26} className="object-cover" />
                                    </div>
                                    <motion.span
                                        key={processingStep} // Triggers animation on text change
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="text-xs font-archivo text-shimmer"
                                    >
                                        {getStatusText()}
                                    </motion.span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 pb-6 bg-[#0a0a0a]">
                        <div className="flex items-end gap-2 bg-[#161616] border border-[#2a2a2a] rounded-xl p-2 pl-4 shadow-inner focus-within:border-[#c68e17]/30 transition-colors">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                disabled={processingStep !== "idle"}
                                placeholder={processingStep === "idle" ? "Ask about strategy, content ideas..." : "Consultant is working..."}
                                className="flex-1 font-archivo bg-transparent border-none text-sm text-white placeholder:text-[#666] focus:outline-none focus:ring-0 resize-none h-[90px] min-h-[90px] max-h-[160px] [&::-webkit-scrollbar]:hidden py-2"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || processingStep !== "idle"}
                                className="p-2 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                            >
                                <ArrowUp className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
