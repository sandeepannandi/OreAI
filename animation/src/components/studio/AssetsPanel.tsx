"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Search, Play, Pause, Music, Volume2 } from "lucide-react";
import { useStudioStore, StudioState } from "../../lib/store/useStudioStore";
import { cn } from "../../lib/utils";

// Component for Hover-to-Play Video
function VideoPreview({ video }: { video: any }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const previewFile = video.video_files?.find((f: any) => f.quality === "sd" || f.width < 1000) || video.video_files?.[0];

  if (!previewFile) return null;

  return (
    <div 
      className="group relative rounded-lg overflow-hidden bg-black/[0.02] border border-black/[0.03] cursor-pointer"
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
          "w-full h-auto object-contain block transition-opacity duration-300",
          isHovered ? "opacity-0" : "opacity-100"
        )} 
      />
      
      <video
        ref={videoRef}
        src={previewFile.link}
        muted
        loop
        playsInline
        className={cn(
          "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
      />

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

// Format duration from seconds to mm:ss
function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AssetsPanel() {
  const activeTab = useStudioStore((state: StudioState) => state.activeTab);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  const [audioSubTab, setAudioSubTab] = useState<"music" | "sfx">("music");
  const [playingTrackId, setPlayingTrackId] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchData = useCallback(async (tab: string, query: string, subTab: string) => {
    setLoading(true);
    setItems([]); 
    // Stop any playing audio when switching tabs
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setPlayingTrackId(null);
    }
    try {
      let endpoint = "/api/pexels/videos";
      if (tab === "Photos") endpoint = "/api/pexels/photos";
      if (tab === "Audio") {
        // Use Freesound API. For "music", search with music-related terms. For "sfx", search with sfx terms.
        const audioQuery = query || (subTab === "music" ? "ambient music" : "sound effect");
        const filterParam = subTab === "music" ? "&filter=duration:[10 TO *]" : "&filter=duration:[0 TO 10]";
        endpoint = `/api/freesound?query=${encodeURIComponent(audioQuery)}&per_page=20${filterParam}`;
      }

      let res;
      if (tab === "Audio") {
        res = await fetch(endpoint);
      } else {
        res = await fetch(`${endpoint}?query=${query || "nature"}&per_page=20`);
      }

      const data = await res.json();
      
      if (tab === "Videos") setItems(data.videos || []);
      else if (tab === "Photos") setItems(data.photos || []);
      else if (tab === "Audio") setItems(data.results || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(activeTab, debouncedSearch, audioSubTab);
  }, [activeTab, debouncedSearch, audioSubTab, fetchData]);

  const toggleAudio = async (track: any) => {
    // Freesound preview URL: track.previews["preview-hq-mp3"] or track.previews["preview-lq-mp3"]
    const trackUrl = track.previews?.["preview-hq-mp3"] || track.previews?.["preview-lq-mp3"];
    
    if (!trackUrl) {
      console.warn("No audio URL found for track:", track);
      return;
    }
    
    if (playingTrackId === track.id) {
      audioRef.current?.pause();
      setPlayingTrackId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(trackUrl);
      audioRef.current = audio;
      
      try {
        setPlayingTrackId(track.id);
        await audio.play();
        
        audio.onended = () => {
          if (audioRef.current === audio) {
            setPlayingTrackId(null);
          }
        };
      } catch (err) {
        if (audioRef.current === audio) {
          setPlayingTrackId(null);
        }
      }
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="w-80 bg-white flex flex-col h-full overflow-hidden border-r border-black/5">
      <div className="p-4 pt-6 space-y-4">
        <h2 className="text-sm font-semibold text-black/80">{activeTab}</h2>
        <div className="space-y-3">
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

          {activeTab === "Audio" && (
            <div className="flex bg-black/[0.03] p-1 rounded-lg">
               <button 
                onClick={() => setAudioSubTab("music")}
                className={cn(
                  "flex-1 py-1.5 text-[10px] font-bold rounded-md transition-all",
                  audioSubTab === "music" ? "bg-white text-black shadow-sm" : "text-black/40 hover:text-black/60"
                )}
               >
                MUSIC
               </button>
               <button 
                onClick={() => setAudioSubTab("sfx")}
                className={cn(
                  "flex-1 py-1.5 text-[10px] font-bold rounded-md transition-all",
                  audioSubTab === "sfx" ? "bg-white text-black shadow-sm" : "text-black/40 hover:text-black/60"
                )}
               >
                EFFECTS
               </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 no-scrollbar">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-14 w-full bg-black/[0.03] rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {activeTab === "Videos" && items.map((video) => (
              <VideoPreview key={video.id} video={video} />
            ))}

            {activeTab === "Photos" && items.map((photo) => (
              <div 
                key={photo.id} 
                className="group relative rounded-lg overflow-hidden bg-black/[0.02] border border-black/[0.03] cursor-pointer transition-all hover:border-[#C68E17]/20"
              >
                {photo.src?.large && (
                  <img 
                    src={photo.src.large} 
                    alt="" 
                    className="w-full h-auto object-contain block hover:scale-[1.02] transition-transform duration-500" 
                  />
                )}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}

            {activeTab === "Audio" && items.map((track) => (
              <div 
                key={track.id} 
                onClick={() => toggleAudio(track)}
                className={cn(
                  "p-3 border rounded-xl flex items-center gap-3 group transition-all cursor-pointer",
                  playingTrackId === track.id ? "bg-[#C68E17]/5 border-[#C68E17]/20 shadow-sm" : "bg-[#f9f9f9] border-black/[0.02] hover:bg-[#f0f0f0]"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all",
                  playingTrackId === track.id ? "bg-[#C68E17] text-white" : "bg-white text-black/40 shadow-sm group-hover:bg-[#C68E17]/10"
                )}>
                   {playingTrackId === track.id ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Music className="w-4 h-4 group-hover:text-[#C68E17]" />}
                </div>
                <div className="flex-1 min-w-0">
                   <p className={cn(
                    "text-[11px] font-semibold truncate",
                    playingTrackId === track.id ? "text-[#C68E17]" : "text-black"
                   )}>
                      {track.name || "Untitled"}
                   </p>
                   <div className="flex items-center gap-2">
                     <p className="text-[10px] text-black/40 truncate">
                        {track.username || "Unknown"}
                     </p>
                     {track.duration && (
                       <span className="text-[9px] text-black/30 font-mono shrink-0">
                         {formatDuration(track.duration)}
                       </span>
                     )}
                   </div>
                </div>
                {playingTrackId === track.id ? <Pause className="w-4 h-4 text-[#C68E17] shrink-0" /> : <Play className="w-4 h-4 text-black/20 group-hover:text-black transition-colors shrink-0" />}
              </div>
            ))}
            
            {!loading && items.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-black/20 uppercase tracking-widest text-[10px] font-bold">
                No items found
              </div>
            )}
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
