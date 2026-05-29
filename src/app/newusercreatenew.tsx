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
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-white/70 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
        >
            <div
                className="w-full max-w-lg transform rounded-2xl bg-white border border-black/5 p-8 shadow-[0_32px_120px_rgba(0,0,0,0.1)] transition-all duration-300 scale-100"
            >
                <div className="flex flex-col items-center text-center space-y-7">


                    <div className="space-y-3">
                        <h2
                            id={`${id}-title`}
                            className="font-playfair text-3xl font-semibold text-black tracking-tight"
                        >
                            Let's Build Your Brand
                        </h2>
                        <p className="font-archivo text-sm text-black/50 max-w-sm mx-auto leading-relaxed">
                            Ore extracts your brand identity, colors, and fonts directly from your website to create your workspace.
                        </p>
                    </div>

                    <div className="w-full space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="https://yourwebsite.com"
                                className={`w-full font-archivo border ${error ? 'border-red-500/50' : 'border-black/10'} rounded-xl px-4 py-3.5 text-sm text-black bg-[#fbfbfb] placeholder:text-black/30 focus:outline-none focus:border-[#C68E17] transition-all shadow-sm`}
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
                            className="w-full h-12 bg-[#C68E17] text-white rounded-xl font-archivo font-medium text-sm hover:bg-[#b07d14] transition-all shadow-lg flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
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
