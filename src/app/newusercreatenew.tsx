"use client";

import { useState } from "react";
import { Loader2, Globe } from "lucide-react";

type NewUserCreateNewProps = {
    id: string;
    open: boolean;
    onConfirm: (url: string) => void;
};

export default function NewUserCreateNew({
    id,
    open,
    onConfirm,
}: NewUserCreateNewProps) {
    const [url, setUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!open) return null;

    const handleProceed = () => {
        const trimmed = url.trim();
        if (!trimmed) {
            setError("Please enter a website URL");
            return;
        }

        if (!trimmed.startsWith("https://") && !trimmed.startsWith("http://")) {
            setError("URL must start with http:// or https://");
            return;
        }

        try {
            const parsedUrl = new URL(trimmed);
            const host = parsedUrl.hostname;
            if (!host || !host.includes(".")) {
                setError("Please enter a valid website domain");
                return;
            }

            setError(null);
            setIsLoading(true);

            // Artificial delay for premium feel
            setTimeout(() => {
                onConfirm(trimmed);
                setIsLoading(false);
            }, 1500);
        } catch {
            setError("Please enter a valid website URL");
        }
    };

    return (
        <div
            id={id}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
        >
            <div
                className="w-full max-w-lg transform rounded-xl bg-white/98 border border-[#222] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)] transition-all duration-300 scale-100"
            >
                <div className="flex flex-col items-center text-center space-y-7">


                    <div className="space-y-2">
                        <h2
                            id={`${id}-title`}
                            className="font-playfair text-3xl font-semibold text-[#222] tracking-tight"
                        >
                            Let's Build Your Brand
                        </h2>
                        <p className="font-archivo text-sm text-[#888] max-w-sm mx-auto">
                            Ore extracts your brand identity, colors, and fonts directly from your website to create your workspace.
                        </p>
                    </div>

                    <div className="w-full space-y-3">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="https://yourwebsite.com"
                                className={`w-full font-archivo border ${error ? 'border-red-500/50' : 'border-[#999]'} rounded-xl px-3 py-3 text-sm text-[#222] placeholder:text-[#555] focus:outline-none focus:border-[#C68E17] transition-all shadow-inner`}
                                value={url}
                                onChange={(e) => {
                                    setUrl(e.target.value);
                                    if (error) setError(null);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleProceed();
                                }}
                                autoFocus
                                disabled={isLoading}
                            />
                        </div>

                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={handleProceed}
                            className="w-full h-10 bg-[#C68E17] text-white rounded-xl font-archivo font-medium text-sm hover:bg-[#b07d14] transition-all shadow-[0_8px_30px_rgba(198,142,23,0.2)] flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <span>Extract Brand Assets</span>
                            )}
                        </button>
                    </div>


                </div>
            </div>
        </div>
    );
}
