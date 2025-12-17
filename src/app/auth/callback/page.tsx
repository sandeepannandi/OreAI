"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace("/brand?new=1");
    }, 1500);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-3">
          <Image
            src="/icon.png"
            alt="Ore logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md"
            priority
          />
          <span className="font-playfair text-3xl font-semibold">Ore</span>
        </div>
        <p className="font-archivo text-sm text-[#b0b0b0]">
          Signing you in and preparing your brand workspace
        </p>
        <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-[#1f1f1f]">
          <div className="h-full w-1/3 animate-loading-bar bg-[#C68E17]" />
        </div>
      </div>
    </div>
  );
}


