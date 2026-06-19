"use client";

import Image from "next/image";
import { supabaseClient } from "../lib/supabaseClient";

type SignInModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

export default function SignInModal({ id, open, onClose }: SignInModalProps) {
  const handleOAuthSignIn = async (provider: "google" | "discord") => {
    const currentPath = typeof window !== "undefined" ? window.location.pathname : "/brand";
    let nextPath = currentPath === "/" ? "/brand" : (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/brand");
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`
        : `/auth/callback?next=${encodeURIComponent(nextPath)}`;

    await supabaseClient.auth.signInWithOAuth({
      provider,
      options: { redirectTo },
    });
  };

  return (
    <div
      id={id}
      className={`fixed inset-0 z-[999] flex items-center justify-center px-4 transition-all duration-200 ${
        open
          ? "pointer-events-auto opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
      } bg-black/40`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-lg transform rounded-2xl bg-white/98 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${
          open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-center">
          <div>
            <h2
              id={`${id}-title`}
              className="font-playfair text-2xl font-medium text-[#111] justify-center items-center text-center"
            >
              Sign in to continue
            </h2>
            <p className="font-archivo mt-1 text-sm text-[#4b4b4b]">
              Create an account or sign in to start generating brand assets.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleOAuthSignIn("google")}
            className="font-archivo flex items-center justify-center gap-3 rounded-xl border border-[#C68E17]/40 bg-[#C68E17]/40 px-4 py-3 text-sm font-medium text-[#000] shadow-sm transition hover:bg-[#C68E17]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b39d6]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center">
              <Image
                src="/uploads/google.svg"
                alt="Google"
                width={20}
                height={20}
                priority
              />
            </span>
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => handleOAuthSignIn("discord")}
            className="font-archivo flex items-center justify-center gap-3 rounded-xl border border-[#C68E17]/40 bg-[#C68E17]/40 px-4 py-3 text-sm font-medium text-[#000] shadow-sm transition hover:bg-[#C68E17]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b39d6]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center">
              <Image
                src="/uploads/discord.svg"
                alt="Discord"
                width={20}
                height={20}
                priority
              />
            </span>
            Continue with Discord
          </button>
        </div>
      </div>
    </div>
  );
}

