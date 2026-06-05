import { create } from 'zustand';

export interface StudioState {
  fps: number;
  duration: number; // in seconds
  currentTime: number; // in seconds
  isPlaying: boolean;
  selectedElementId: string | null;
  canvas: any | null; 
  backgroundColor: string;
  activeTab: string;
  
  // Actions
  setFps: (fps: number) => void;
  setCurrentTime: (time: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setSelectedElementId: (id: string | null) => void;
  setCanvas: (canvas: any) => void;
  setBackgroundColor: (color: string) => void;
  setActiveTab: (tab: string) => void;
  togglePlay: () => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  fps: 30,
  duration: 10,
  currentTime: 0,
  isPlaying: false,
  selectedElementId: null,
  canvas: null,
  backgroundColor: "#ffffff",
  activeTab: "Videos",

  setFps: (fps) => set({ fps }),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setSelectedElementId: (selectedElementId) => set({ selectedElementId }),
  setCanvas: (canvas) => set({ canvas }),
  setBackgroundColor: (backgroundColor) => set({ backgroundColor }),
  setActiveTab: (activeTab) => set({ activeTab }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
