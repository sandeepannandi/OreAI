"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Download, 
  LayoutGrid, 
  ChevronDown, 
  Undo2, 
  Redo2, 
  Wand2, 
  Folder, 
  MoreHorizontal,
  Cloud,
  Play,
  Trash2,
  Minus,
  Plus
} from "lucide-react";
import dynamic from "next/dynamic";
import { StudioSidebar } from "../../components/studio/Sidebar";
import { AssetsPanel } from "../../components/studio/AssetsPanel";

const FabricCanvas = dynamic(
  () => import("../../components/studio/canvas/FabricCanvas").then((mod) => mod.FabricCanvas),
  { ssr: false }
);

export default function StudioPage() {
  return (
    <div className="h-screen w-full bg-white text-black font-archivo flex overflow-hidden">
      {/* 1. Far Left Sidebar */}
      <StudioSidebar />

      {/* 2. Assets/Effects Panel */}
      <AssetsPanel />

      {/* 3. Main Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#f5f5f9]">
        {/* Top Header/Toolbar */}
        <header className="h-12 bg-white flex items-center justify-between px-6 z-40">
           {/* Left: Project Info */}
           <div className="flex-1 flex items-center">
              <div className="flex items-center gap-2 cursor-pointer hover:bg-black/5 px-2.5 py-2 rounded-lg transition-all group">
                 <Cloud className="w-4 h-4 text-black/70 group-hover:text-black" />
                 <span className="text-xs font-medium flex items-center gap-2">
                    New Project
                    <ChevronDown className="w-3 h-3 opacity-70" />
                 </span>
              </div>
           </div>
           
           {/* Center: Controls */}
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 px-3 py-2 hover:bg-black/5 rounded-lg transition-all cursor-pointer">
                 <span className="text-xs font-medium text-black/80">100%</span>
                 <ChevronDown className="w-3 h-3 opacity-80" />
              </div>
              <div className="h-4 w-px bg-black/10 mx-1" />
              <div className="flex items-center gap-1">
                 <button className="p-2 hover:bg-black/5 rounded transition-colors text-black/80">
                   <Undo2 className="w-4 h-4" />
                 </button>
                 <button className="p-2 hover:bg-black/5 rounded transition-colors text-black/80">
                   <Redo2 className="w-4 h-4" />
                 </button>
              </div>
           </div>

           {/* Right: Actions */}
           <div className="flex-1 flex items-center justify-end gap-3">
              <div className="flex items-center gap-1">
                 <button className="p-2 hover:bg-black/5 rounded-md transition-all text-black/70">
                    <Folder className="w-4 h-4" />
                 </button>
              </div>
              <button className="flex items-center gap-2 bg-[#C68E17] text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all hover:bg-[#b07d14]">
                 <Download className="w-4 h-4" />
                 Export
              </button>
           </div>
        </header>

        {/* Canvas Area */}
        <div className="flex-1 relative overflow-hidden flex flex-col">
           <div className="flex-1 relative">
              <FabricCanvas />
           </div>

           {/* Canvas Bottom Controls */}
           <div className="h-10 border-t border-black/5 bg-white/80 backdrop-blur-md flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                 <LayoutGrid className="w-4 h-4 text-black/40" />
                 <div className="h-4 w-px bg-black/10" />
                 <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Widescreen</span>
              </div>
              
              <div className="flex items-center gap-6">
                 <div className="flex items-center gap-1.5 font-mono text-xs text-black/60">
                    <Play className="w-3 h-3 fill-current" />
                    00:03:00 <span className="opacity-40">/ 02:16:07</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Minus className="w-3 h-3 opacity-40 hover:opacity-100 cursor-pointer" />
                    <div className="w-32 h-1 bg-black/5 rounded-full relative">
                       <div className="absolute left-0 top-0 h-full w-[40%] bg-black rounded-full" />
                    </div>
                    <Plus className="w-3 h-3 opacity-40 hover:opacity-100 cursor-pointer" />
                 </div>
              </div>

              <Trash2 className="w-4 h-4 text-black/20 hover:text-red-500 cursor-pointer transition-colors" />
           </div>
        </div>

        {/* Timeline (Placeholder) */}
        <div className="h-[300px] bg-white border-t border-black/5 px-6 pt-6 overflow-hidden">
           <div className="flex items-center gap-4 text-[10px] font-bold text-black/20 uppercase tracking-[0.2em] mb-4">
              <span>00:00</span>
              <span className="flex-1 h-px bg-black/5" />
              <span>01:00</span>
              <span className="flex-1 h-px bg-black/5" />
              <span>02:00</span>
              <span className="flex-1 h-px bg-black/5" />
              <span>03:00</span>
              <span className="flex-1 h-px bg-black/5" />
              <span>04:00</span>
           </div>

           <div className="space-y-3 opacity-50">
              <div className="h-12 bg-black/5 rounded-xl border border-black/5 flex items-center px-4">
                 <div className="w-40 h-8 bg-[#C68E17]/20 border border-[#C68E17]/30 rounded-lg flex items-center px-3 gap-2">
                    <Wand2 className="w-3 h-3 text-[#C68E17]" />
                    <span className="text-[10px] font-bold text-[#C68E17]">Retro Shake 3</span>
                 </div>
              </div>
              <div className="h-12 bg-black/5 rounded-xl border border-black/5" />
              <div className="h-12 bg-black/5 rounded-xl border border-black/5" />
           </div>
        </div>
      </div>
    </div>
  );
}
