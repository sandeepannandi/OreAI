"use client";

import { X, ArrowUp, User, UserRound } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

type ConsultSidePanelProps = {
    open: boolean;
    onClose: () => void;
    brandData: any;
    workspaceUrl?: string;
};

export default function ConsultSidePanel({ open, onClose, brandData, workspaceUrl }: ConsultSidePanelProps) {
    const [input, setInput] = useState("");

    const formatUrl = (url?: string) => {
        if (!url) return "";
        return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    };

    const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
        {
            role: "assistant",
            content: `Hello! I'm your brand strategy assistant. I have all the context about ${formatUrl(workspaceUrl) || "your brand"}. How can I help you today?`
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Update greeting when workspaceUrl becomes available
    useEffect(() => {
        if (workspaceUrl && messages.length === 1 && messages[0].role === "assistant") {
            setMessages([
                {
                    role: "assistant",
                    content: `Hello! I'm your brand strategy assistant. I have all the context about ${formatUrl(workspaceUrl)}. How can I help you today?`
                }
            ]);
        }
    }, [workspaceUrl]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        setMessages(prev => [...prev, { role: "user", content: input }]);
        const currentInput = input;
        setInput("");

        // Simulate thinking/response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "I'm analyzing your brand data to answer that... (This is a demo response)"
            }]);
        }, 1000);
    };

    return (
        <>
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
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                {msg.role === "assistant" && (
                                    <div className="w-6 h-6 rounded-md overflow-hidden flex-shrink-0 mt-0 relative">
                                        <Image src="/icon.png" alt="Ore" width={20} height={20} className="object-cover" />
                                    </div>
                                )}

                                <div
                                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12px] font-archivo leading-relaxed break-words break-all whitespace-pre-wrap ${msg.role === "user"
                                        ? "bg-[#C68E17] text-white"
                                        : "bg-[#1a1a1a] border border-[#333] text-[#ccc]"
                                        }`}
                                >
                                    {msg.content}
                                </div>

                                {msg.role === "user" && (
                                    <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mt-0 relative">
                                        <Image src="/uploads/pfp.webp" alt="User" fill className="object-cover" />
                                    </div>
                                )}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 pb-6 bg-[#0a0a0a]">
                        <div className="flex items-end gap-2">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Ask about strategy, content ideas..."
                                className="flex-1 font-archivo bg-[#161616] border border-[#2a2a2a] rounded-xl pl-4 pr-4 py-3 text-sm text-white placeholder:text-[#666] focus:outline-none focus:border-[#C68E17]/30 transition-colors resize-none h-[80px] min-h-[80px] max-h-[160px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] shadow-inner"
                                style={{ height: "80px" }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="p-2 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed group mb-[1px]"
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
