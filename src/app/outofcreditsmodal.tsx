"use client";

type OutOfCreditsModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
    onUpgrade: () => void;
    currentBalance: number;
    requiredCredits?: number | null;
};

export default function OutOfCreditsModal({
    id,
    open,
    onClose,
    onUpgrade,
    currentBalance,
    requiredCredits,
}: OutOfCreditsModalProps) {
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
                            Credit Limit Reached
                        </h2>
                        <p className="font-archivo mt-1 text-sm text-[#555]">
                            You do not have enough credits to perform this action. Upgrade your plan to continue generating premium assets and rendering videos.
                        </p>
                        
                        <div className="mt-4 p-3 bg-[#f9f9f9] border border-[#e1e1e1] rounded-lg text-xs font-archivo text-[#666] flex flex-col gap-1.5">
                            <div className="flex justify-between">
                                <span>Your balance:</span>
                                <span className="font-semibold text-[#111]">{currentBalance.toFixed(2)} credits</span>
                            </div>
                            {requiredCredits !== undefined && requiredCredits !== null && (
                                <div className="flex justify-between border-t border-[#e1e1e1] pt-1.5">
                                    <span>Credits required:</span>
                                    <span className="font-semibold text-[#111]">{requiredCredits.toFixed(2)} {(requiredCredits === 1) ? 'credit' : 'credits'}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3 font-archivo text-sm font-medium">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onUpgrade}
                        className="px-4 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(198,142,23,0.2)] flex items-center justify-center"
                    >
                        Upgrade Plan
                    </button>
                </div>
            </div>
        </div>
    );
}
