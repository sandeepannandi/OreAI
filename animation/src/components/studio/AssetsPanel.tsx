"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Search, Play } from "lucide-react";
import { useStudioStore } from "../../lib/store/useStudioStore";
import { cn } from "../../lib/utils";

export function AssetsPanel() {
  const activeTab = useStudioStore((state) => state.activeTab);
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchVideos = useCallback(async (query: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/pexels/videos?query=${query || "nature"}&per_page=20`);
      const data = await res.json();
      if (data.videos) {
        setVideos(data.videos);
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "Videos") {
      fetchVideos(debouncedSearch);
    }
  }, [activeTab, debouncedSearch, fetchVideos]);

  return (
    <div className="w-80 bg-white flex flex-col h-full overflow-hidden border-r border-black/5">
      {/* Search Header */}
      <div className="p-4 pt-6 space-y-3">
        <h2 className="text-sm font-semibold text-black/80">{activeTab}</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f6f6f6] border border-transparent rounded-xl py-2.5 pl-8 pr-4 text-xs font-medium outline-none focus:border-[#C68E17]/20 focus:bg-[#f3f3f3] transition-all"
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 no-scrollbar">
        {activeTab === "Videos" ? (
          <div className="space-y-3">
            {loading ? (
              // Skeleton Loading State
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-2 animate-pulse">
                   <div className="aspect-video w-full bg-black/[0.03] rounded-xl" />
                   <div className="h-2 w-2/3 bg-black/[0.03] rounded-full mx-1" />
                </div>
              ))
            ) : (
              // Video List (1 per row)
              <div className="flex flex-col gap-3">
                {videos.map((video) => (
                  <div 
                    key={video.id} 
                    className="group relative aspect-video rounded-lg overflow-hidden bg-black/[0.02] border border-black/[0.03] cursor-pointer transition-all"
                  >
                    <img 
                      src={video.image} 
                      alt="" 
                      className="w-full h-full object-cover transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                       <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-lg flex items-center justify-center transition-all">
                          <Play className="w-5 h-5 text-white fill-current" />
                       </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-1.5 py-1 bg-white/60 rounded-lg text-[10px] font-semibold text-black backdrop-blur-md">
                       {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, "0")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 opacity-30">
             <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center mb-4">
                {activeTab === "Photos" && <Search className="w-5 h-5" />}
             </div>
             <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{activeTab} section coming soon</p>
          </div>
        )}
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
