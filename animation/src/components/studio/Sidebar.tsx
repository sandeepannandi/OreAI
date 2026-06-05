"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Video, 
  Image as ImageIcon, 
  Music, 
  Type,
  Shapes,
  Webcam, 
} from "lucide-react";
import { cn } from "../../lib/utils";

const sidebarItems = [
  { icon: <Video />, label: "Videos" },
  { icon: <ImageIcon />, label: "Photos" },
  { icon: <Music />, label: "Audio" },
  { icon: <Type />, label: "Text" },
  { icon: <Shapes/>, label: "Shapes"},
  { icon: <Webcam/>, label: "Webcam"}
];

export function StudioSidebar() {
  return (
    <aside className="w-20 flex flex-col items-center py-6 gap-10 z-50">
      <div className="mb-0">
        <Link href="/" className="flex items-center justify-center">
          <Image 
            src="/icon2.webp" 
            width={32}
            height={32}
            alt="Ore Logo" 
            priority
          />
        </Link>
      </div>

      <div className="flex-1 flex flex-col gap-2 w-full px-2">
        {sidebarItems.map((item, i) => (
          <button 
            key={i} 
            className={cn(
              "flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-300 gap-1.5",
              item.label === "Videos" ? "bg-[#C68E17]/10 text-[#C68E17]" : "text-black/70 hover:bg-black/5 hover:text-black"
            )}
          >
            {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-5 h-5" })}
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
