"use client";

import { useState } from "react";
import { Loader2, AlertCircle } from "lucide-react";

type DowngradeModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
    targetPlanName: string;
};

export default function DowngradeModal({
    id,
    open,
    onClose,
    onConfirm,
    targetPlanName,
}: DowngradeModalProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirm = async () => {
        setIsLoading(true);
        try {
            await onConfirm();
            onClose();
        } catch (err) {
            console.error("Downgrade error:", err);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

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
                className={`w-full max-w-md transform rounded-2xl bg-white/98 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    }`}
            >
                <div className="flex items-start gap-4">
                    <div>
                        <h2 className="font-playfair text-xl font-semibold text-[#111]">
                            Downgrade to {targetPlanName}?
                        </h2>
                        <div className="font-archivo mt-2 space-y-3 text-sm text-[#555] leading-relaxed">
                            <p>
                                You are about to schedule a downgrade. Your current premium features and credit limits will remain active until the <strong>end of your current billing cycle</strong>.
                            </p>
                            <p className="bg-[#f9f9f9] p-3 rounded-lg border border-[#eee]">
                                After that, your account will automatically transition to the {targetPlanName} plan.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex justify-end gap-3 font-archivo text-sm">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-5 py-2.5 rounded-xl border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors font-medium disabled:opacity-50"
                    >
                        Keep Current Plan
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#e54646] text-white hover:bg-[#d43535] transition-colors font-medium shadow-[0_8px_30px_rgba(229,70,70,0.2)] disabled:opacity-50"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Processing
                            </>
                        ) : (
                            "Confirm Downgrade"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
