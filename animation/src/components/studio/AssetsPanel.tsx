"use client";

import React from "react";
import { Search } from "lucide-react";
import Image from "next/image";

const categories = ["blur", "zoom", "retro", "shake", "rainbow"];

const trendingEffects = [
  { name: "Sharpen Ed...", image: "https://images.unsplash.com/photo-1515405299443-4cc0175d9494?w=200" },
  { name: "Spooky Night", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=200" },
  { name: "Retro Shake", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=200" },
  { name: "Auto Style", image: "https://images.unsplash.com/photo-1492691523567-6170c3295dfa?w=200" },
  { name: "Dark Night", image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=200" },
  { name: "Diamond", image: "https://images.unsplash.com/photo-1544923246-77307dd654ca?w=200" },
];

export function AssetsPanel() {
  return (
    <div className="w-80 bg-[#fafafa] border-r border-black/5 flex flex-col h-full overflow-hidden">
      {/* Search Header */}
      <div className="p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
          <input 
            type="text" 
            placeholder="Search effects" 
            className="w-full bg-white border border-black/5 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-black/10 transition-all shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button key={cat} className="px-4 py-1.5 bg-white border border-black/5 rounded-full text-xs font-medium text-black/60 whitespace-nowrap hover:bg-white/80 transition-all">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Effects Grid */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-8 no-scrollbar">
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-black/40">Trending</h3>
          <div className="grid grid-cols-3 gap-3">
            {trendingEffects.map((effect, i) => (
              <div key={i} className="space-y-2 group cursor-pointer">
                <div className="aspect-[3/4] rounded-xl overflow-hidden relative border border-black/5">
                   <img src={effect.image} alt={effect.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all" />
                </div>
                <p className="text-[10px] font-medium text-black/60 truncate">{effect.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-black/40">For You</h3>
          <div className="grid grid-cols-3 gap-3">
             {trendingEffects.slice(0, 3).map((effect, i) => (
               <div key={i} className="space-y-2 group cursor-pointer">
                 <div className="aspect-[3/4] rounded-xl overflow-hidden relative border border-black/5">
                    <img src={effect.image} alt={effect.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <p className="text-[10px] font-medium text-black/60 truncate">{effect.name}</p>
               </div>
             ))}
          </div>
        </section>
      </div>
    </div>
  );
}
