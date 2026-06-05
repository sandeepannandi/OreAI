"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Search, Play, Pause, Music, ImageIcon, Film, Loader2 } from "lucide-react";
import { useStudioStore, StudioState } from "../../lib/store/useStudioStore";
import { cn } from "../../lib/utils";

// Component for Hover-to-Play Video
function VideoPreview({ video }: { video: any }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const previewFile = video.video_files.find((f: any) => f.quality === "sd" || f.width < 1000) || video.video_files[0];

  return (
    <div 
      className="group relative aspect-video rounded-lg overflow-hidden bg-black/[0.02] border border-black/[0.03] cursor-pointer"
      onMouseEnter={() => {
        setIsHovered(true);
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      <img 
        src={video.image} 
        alt="" 
        className={cn(
          "w-full h-full object-cover transition-opacity duration-300",
          isHovered ? "opacity-0" : "opacity-100"
        )} 
      />
      
      {isHovered && (
        <video
          ref={videoRef}
          src={previewFile.link}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center pointer-events-none">
         <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-lg flex items-center justify-center">
            <Play className="w-5 h-5 text-white fill-current" />
         </div>
      </div>
      
      <div className="absolute bottom-2 right-2 px-1.5 py-1 bg-white/60 rounded-lg text-[10px] font-semibold text-black backdrop-blur-md">
         {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, "0")}
      </div>
    </div>
  );
}

export function AssetsPanel() {
  const activeTab = useStudioStore((state: StudioState) => state.activeTab);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchData = useCallback(async (tab: string, query: string) => {
    setLoading(true);
    try {
      let endpoint = "/api/pexels/videos";
      if (tab === "Photos") endpoint = "/api/pexels/photos";
      if (tab === "Audio") endpoint = "/api/pixabay/audio";

      const res = await fetch(`${endpoint}?query=${query || (tab === "Audio" ? "lofi" : "nature")}&per_page=20`);
      const data = await res.json();
      
      if (tab === "Videos") setItems(data.videos || []);
      else if (tab === "Photos") setItems(data.photos || []);
      else if (tab === "Audio") setItems(data.hits || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(activeTab, debouncedSearch);
  }, [activeTab, debouncedSearch, fetchData]);

  return (
    <div className="w-80 bg-white flex flex-col h-full overflow-hidden border-r border-black/5">
      <div className="p-4 pt-6 space-y-3">
        <h2 className="text-sm font-semibold text-black/80">{activeTab}</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f6f6f6] border border-transparent rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium outline-none focus:border-[#C68E17]/20 focus:bg-[#f3f3f3] transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 no-scrollbar">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-video w-full bg-black/[0.03] rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {activeTab === "Videos" && items.map((video) => (
              <VideoPreview key={video.id} video={video} />
            ))}

            {activeTab === "Photos" && items.map((photo) => (
              <div key={photo.id} className="group relative aspect-video rounded-lg overflow-hidden bg-black/[0.02] border border-black/[0.03] cursor-pointer">
                <img src={photo.src.large} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}

            {activeTab === "Audio" && items.map((track) => (
              <div key={track.id} className="p-3 bg-[#f9f9f9] border border-black/[0.02] rounded-xl flex items-center gap-3 group hover:bg-[#f0f0f0] transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#C68E17]/10">
                   <Music className="w-4 h-4 text-black/40 group-hover:text-[#C68E17]" />
                </div>
                <div className="flex-1 min-w-0">
                   <p className="text-[10px] font-bold text-black truncate uppercase tracking-wider">{track.tags}</p>
                   <p className="text-[10px] text-black/40 truncate">{track.user}</p>
                </div>
                <Play className="w-4 h-4 text-black/20 group-hover:text-black transition-colors" />
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
