"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DotMatrix } from "./dot-matrix";

interface FooterProps {
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function Footer() {
  return (
    <footer className="pt-16 bg-[#f9f9f9] border-t border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Image src="/icon2.webp" width={28} height={28} alt="Ore Logo" />
            <div className="flex flex-col">
              <span className="font-archivo text-lg font-medium text-black leading-tight">Animation</span>
              <span className="font-archivo text-[10px] italic text-black/40 leading-tight">by Ore</span>
            </div>
          </div>
          <p className="text-black/60 text-xs font-archivo">© 2026 Ore AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
             <a href="https://x.com/SandeepanNandi" className="text-black/30 hover:text-black transition-colors"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
             <a href="https://instagram.com/itsore.ai" className="text-black/30 hover:text-black transition-colors"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.28.058 1.688.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.058-1.28.072-1.688.072-4.948 0-3.259-.014-3.668-.072-4.948-.197-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg></a>
          </div>
        </div>
        
         <div className="flex flex-row gap-8 text-sm font-medium">
            <Link href="/privacy" className="text-black/40 hover:text-black transition-colors font-archivo">Privacy Policy</Link>
            <Link href="/terms" className="text-black/40 hover:text-black transition-colors font-archivo">Terms of Service</Link>
         </div>
      </div>

      <div className="w-full h-48 overflow-hidden">
         <DotMatrix />
      </div>
    </footer>
  );
}
