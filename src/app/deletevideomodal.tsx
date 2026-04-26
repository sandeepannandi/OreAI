"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

type DeleteVideoModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
};

export default function DeleteVideoModal({
    id,
    open,
    onClose,
    onConfirm,
}: DeleteVideoModalProps) {
    const [isLoading, setIsLoading] = useState(false);

    // Reset state when modal opens/closes
    useEffect(() => {
        if (open) {
            setIsLoading(false);
        }
    }, [open]);

    const handleConfirm = async () => {
        setIsLoading(true);
        // Add artificial delay for premium feel
        await new Promise(resolve => setTimeout(resolve, 800));
        await onConfirm();
        setIsLoading(false);
        onClose();
    };

    return (
        <div
            id={id}
            className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-200 ${open
                ? "pointer-events-auto opacity-100 backdrop-blur-sm"
                : "pointer-events-none opacity-0"
                } bg-black/20`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`w-full max-w-md transform rounded-xl bg-white/98 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    }`}
            >
                <div className="flex items-start justify-between">
                    <div>
                        <h2
                            id={`${id}-title`}
                            className="font-playfair text-xl font-semibold text-[#111]"
                        >
                            Delete this generated video?
                        </h2>
                        <p className="font-archivo mt-1 text-sm text-[#555]">
                            This will permanently remove the generated scene from your library. This action cannot be reversed.
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3 font-archivo text-sm">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                        disabled={isLoading}
                    >
                        Keep Video
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirm}
                        className="px-4 py-2 min-w-[120px] rounded-lg bg-[#e54646] text-white hover:bg-[#d43535] transition-colors shadow-[0_8px_30px_rgba(229,70,70,0.2)] flex items-center justify-center"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">Permanently Delete</span>
                            </div>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
