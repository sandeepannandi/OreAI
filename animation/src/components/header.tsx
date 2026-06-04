"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

interface HeaderProps {
  onLaunchClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function Header({ onMouseEnter, onMouseLeave }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 z-[500] w-full flex items-center justify-center bg-transparent transition-all duration-300 pointer-events-none">
      <div className="flex items-center justify-between w-full backdrop-blur-lg bg-white/70 px-6 py-4 pointer-events-auto">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Image 
              src="/icon2.webp" 
              width={28}
              height={28}
              alt="Ore Logo" 
            />
            <div className="flex flex-col">
              <span className="font-archivo text-lg font-medium text-black leading-tight">Animation</span>
              <span className="font-archivo text-[10px] italic text-black/50 leading-tight">by Ore</span>
            </div>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black">
          <Link href="/#features" className="hover:text-black/60 transition-colors duration-300">Features</Link>
          <Link href="/#pricing" className="hover:text-black/60 transition-colors duration-300">Pricing</Link>
        </nav>

        <button 
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="rounded-lg cursor-pointer bg-[#C68E17] text-sm px-5 py-2 font-medium text-white hover:bg-[#b07d14] transition-all duration-300 shadow-[0_4px_12px_rgba(198,142,23,0.2)]"
        >
          Launch Studio
        </button>
      </div>
    </header>
  );
}
