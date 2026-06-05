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
import { useStudioStore, StudioState } from "../../lib/store/useStudioStore";

const sidebarItems = [
  { icon: <Video />, label: "Videos" },
  { icon: <ImageIcon />, label: "Photos" },
  { icon: <Music />, label: "Audio" },
  { icon: <Type />, label: "Text" },
  { icon: <Shapes/>, label: "Shapes"},
  { icon: <Webcam/>, label: "Webcam"}
];

export function StudioSidebar() {
  const activeTab = useStudioStore((state: StudioState) => state.activeTab);
  const setActiveTab = useStudioStore((state: StudioState) => state.setActiveTab);

  return (
    <aside className="w-22 bg-white flex flex-col items-center py-6 gap-10 z-50">
      <div className="mb-2 shrink-0">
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

      <div className="flex-1 flex flex-col gap-2 w-full px-2 overflow-y-auto no-scrollbar">
        {sidebarItems.map((item, i) => (
          <button 
            key={i} 
            onClick={() => setActiveTab(item.label)}
            className={cn(
              "flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-300 gap-1.5 shrink-0",
              activeTab === item.label ? "bg-[#C68E17]/10 text-[#C68E17]" : "text-black/70 hover:bg-black/5 hover:text-black"
            )}
          >
            {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-5 h-5", strokeWidth: activeTab === item.label ? 2.5 : 2 })}
            <span className={cn("text-xs font-medium", activeTab === item.label ? "opacity-100" : "opacity-100")}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
