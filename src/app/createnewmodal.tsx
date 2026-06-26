"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

type CreateNewModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
  onConfirm: (url: string) => void;
};

export default function CreateNewModal({
  id,
  open,
  onClose,
  onConfirm,
}: CreateNewModalProps) {
  const [step, setStep] = useState<"confirm" | "input">("confirm");
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (open) {
      setStep("confirm");
      setUrl("");
      setIsLoading(false);
    }
  }, [open]);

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
        {step === "confirm" ? (
          <>
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id={`${id}-title`}
                  className="font-playfair text-xl font-semibold text-[#111]"
                >
                  Create new brand workspace?
                </h2>
                <p className="font-archivo mt-1 text-sm text-[#555]">
                  This will spin up a fresh space for a new brand. You can always come
                  back to your existing workspaces.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 font-archivo text-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setStep("input")}
                className="px-4 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
              >
                Yes, create new
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setStep("confirm")}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-black/5 transition-all duration-300 group mb-3"
                >
                  <ArrowLeft className="w-4 h-4 text-black/60 group-hover:text-black transition-colors" />
                  <span className="text-sm font-archivo font-medium text-black/60 group-hover:text-black transition-colors">Back</span>
                </button>
                <h2
                  className="font-playfair text-xl font-semibold text-[#111]"
                >
                  Paste a URL and leave it to Ore
                </h2>
                <p className="font-archivo mt-1 text-sm text-[#555]">
                  We magically extract your brand's essence, colors, fonts, and vibe to build your workspace.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="text"
                placeholder="https://yourwebsite.com"
                className="flex-1 font-archivo bg-[#f5f5f5] border border-[#e1e1e1] rounded-lg px-3 py-2 text-sm text-[#111] placeholder:text-[#999] focus:outline-none focus:border-[#C68E17]"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="w-9 h-9 bg-[#C68E17] hover:bg-[#b07d14] rounded-lg flex items-center justify-center transition-colors"
                onClick={() => {
                  const trimmed = url.trim();
                  if (!trimmed.startsWith("https://") || isLoading) {
                    return;
                  }
                  try {
                    const parsedUrl = new URL(trimmed);
                    const host = parsedUrl.hostname;
                    if (!host || !host.includes(".")) {
                      return;
                    }
                    // Valid URL - Show loader for 1.5 sec
                    setIsLoading(true);
                    setTimeout(() => {
                      onConfirm(trimmed);
                      onClose();
                    }, 1500);
                  } catch {
                    // invalid URL, do nothing (or show error)
                    return;
                  }
                }}
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 text-white animate-spin" />
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 25 25"
                    className="h-5 w-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10" />
                  </svg>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


