"use client";

import { useState } from "react";
import { Loader2, Globe, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type NewUserCreateNewProps = {
    id: string;
    open: boolean;
    onConfirm: (url: string) => void;
};

function DottedPattern() {
    return (
        <div className="absolute inset-x-0 bottom-0 h-[450px] pointer-events-none overflow-hidden">
            {/* The Dots: 2.5px circles, 14px spacing, early fade */}
            <div 
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(to top, #C68E17 0%, rgba(198, 142, 23, 0.4) 15%, transparent 55%)',
                    maskImage: 'radial-gradient(circle at center, black 1.5px, transparent 1.35px)',
                    maskSize: '14px 14px',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 1.5px, transparent 1.35px)',
                    WebkitMaskSize: '14px 14px'
                }}
            />
            
            {/* Bottom-most highlight line */}
            <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C68E17]/40 to-transparent" />
        </div>
    );
}

export default function NewUserCreateNew({
    id,
    open,
    onConfirm,
}: NewUserCreateNewProps) {
    const [url, setUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    if (!open) return null;

    const handleProceed = () => {
        const trimmed = url.trim();
        if (!trimmed) {
            setError("Please enter a website URL");
            return;
        }

        if (!trimmed.startsWith("https://") && !trimmed.startsWith("http://")) {
            setError("Please enter a valid website URL.");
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
            className="fixed inset-0 z-[100] bg-white overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
        >
            <DottedPattern />

            {/* Back Button */}
            <div className="absolute top-8 left-8 z-20">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-black/5 transition-all duration-300 group"
                    aria-label="Go back"
                >
                    <ArrowLeft className="w-4 h-4 text-black/60 group-hover:text-black transition-colors" />
                    <span className="text-sm font-archivo font-medium text-black/60 group-hover:text-black transition-colors">Back</span>
                </button>
            </div>

            <div className="flex items-start justify-center min-h-screen pt-[18vh] relative z-10">
                <div className="w-full max-w-lg p-8 transition-all duration-300">
                    <div className="flex flex-col items-center text-center space-y-10">
                        <div className="space-y-3 flex flex-col items-center">
                            <Image
                                src="/icon2.webp"
                                alt="Ore logo"
                                width={48}
                                height={48}
                                priority
                                className="mb-8"
                            />
                            <h2
                                id={`${id}-title`}
                                className="font-playfair text-3xl font-semibold text-black"
                            >
                                Let's Build Your Brand
                            </h2>
                            <p className="font-archivo text-sm text-black/50 max-w-sm mx-auto leading-relaxed">
                                Ore extracts your brand identity, colors, and fonts directly from your website to create your workspace.
                            </p>
                        </div>

                        <div className="mt-0 w-full max-w-lg p-1.5 bg-black/[0.02] rounded-2xl border border-black/5">
                            <div className={`flex items-center gap-3 rounded-xl border ${error ? 'border-red-500/30' : 'border-black/10'} bg-white/95 px-1 py-1 backdrop-blur-lg`}>
                                <input
                                    type="text"
                                    placeholder="https://yourwebsite.com"
                                    className="flex-1 font-archivo bg-transparent text-sm text-black ml-2 placeholder:text-black/50 focus-visible:outline-none"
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
                                <button
                                    type="button"
                                    disabled={isLoading}
                                    onClick={handleProceed}
                                    className="grid h-9 w-9 place-items-center rounded-lg bg-[#C68E17] text-white hover:bg-[#C68E17]/90 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68E17]"
                                    aria-label="Extract Brand Assets"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <ArrowIcon />
                                    )}
                                </button>
                            </div>
                            {error && (
                                <p className="mt-2 text-[12px] font-archivo text-red-500 text-left ml-2">
                                    {error}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ArrowIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
                d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
