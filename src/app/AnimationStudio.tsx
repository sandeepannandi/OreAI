"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Zap, LucideImage, FileCode, ArrowRight, Loader2 } from "lucide-react";

interface AnimationStudioProps {
    onBack: () => void;
}

type StudioView = "upload" | "editor";
type AssetType = "image" | "svg";

export default function AnimationStudio({ onBack }: AnimationStudioProps) {
    const [view, setView] = useState<StudioView>("upload");
    const [assetType, setAssetType] = useState<AssetType | null>(null);
    const [assetUrl, setAssetUrl] = useState<string | null>(null);
    const [svgContent, setSvgContent] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [animationSettings, setAnimationSettings] = useState({
        type: "ken-burns",
        intensity: 50,
        duration: 3,
        delay: 0,
        easing: "power1.inOut",
        loop: true
    });
    const [isPlaying, setIsPlaying] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [loopCount, setLoopCount] = useState(1);
    const [exportConfig, setExportConfig] = useState({
        format: "MP4",
        resolution: "1080p"
    });
    const [isRendering, setIsRendering] = useState(false);
    const [renderProgress, setRenderProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const assetRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    // Initial load of GSAP
    React.useEffect(() => {
        if (typeof window !== "undefined") {
            import("gsap").then((gsapModule) => {
                const gsap = gsapModule.default;
                // Keep a reference if needed
            });
        }
    }, []);

    // Animation Logic
    React.useEffect(() => {
        if (view !== "editor" || !assetRef.current) return;
        
        import("gsap").then((gsapModule) => {
            const gsap = gsapModule.default;
            
            if (timelineRef.current) {
                timelineRef.current.kill();
            }

            const ctx = gsap.context(() => {
                const tl = gsap.timeline({ 
                    repeat: animationSettings.loop ? -1 : 0,
                    delay: animationSettings.delay,
                    paused: !isPlaying,
                    onUpdate: () => {
                        setCurrentTime(tl.progress());
                    },
                    onRepeat: () => {
                        setLoopCount(prev => prev + 1);
                    }
                });
                timelineRef.current = tl;

                const target = assetRef.current;
                const factor = animationSettings.intensity / 100;
                const dur = animationSettings.duration;
                const ease = animationSettings.easing;

                gsap.set(target, { clearProps: "all" });

                switch (animationSettings.type) {
                    case "ken-burns":
                        tl.fromTo(target, 
                            { scale: 1, x: 0, y: 0 },
                            { scale: 1 + (0.4 * factor), x: 30 * factor, y: 15 * factor, duration: dur, ease: ease }
                        ).to(target, { scale: 1, x: 0, y: 0, duration: dur, ease: ease });
                        break;
                    case "pan":
                        tl.fromTo(target,
                            { x: -50 * factor },
                            { x: 50 * factor, duration: dur, ease: ease }
                        ).to(target, { x: -50 * factor, duration: dur, ease: ease });
                        break;
                    case "pulse":
                        tl.to(target, {
                            scale: 1 + (0.2 * factor),
                            duration: dur / 2,
                            ease: ease
                        }).to(target, {
                            scale: 1,
                            duration: dur / 2,
                            ease: ease
                        });
                        break;
                    case "float":
                        tl.to(target, {
                            y: -30 * factor,
                            duration: dur / 2,
                            ease: ease
                        }).to(target, {
                            y: 0,
                            duration: dur / 2,
                            ease: ease
                        });
                        break;
                    case "shimmer":
                        // Create a gradient overlay for shimmer
                        const shimmer = document.createElement('div');
                        shimmer.className = "absolute inset-0 pointer-events-none overflow-hidden z-10";
                        shimmer.innerHTML = `<div class="shimmer-sweep w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full rotate-12" />`;
                        target.appendChild(shimmer);
                        tl.to(shimmer.querySelector('.shimmer-sweep'), {
                            x: '200%',
                            duration: dur,
                            ease: "none"
                        });
                        break;
                    case "bounce-in":
                        tl.from(target, {
                            y: -100 * factor,
                            scale: 0.5,
                            opacity: 0,
                            duration: dur,
                            ease: "bounce.out"
                        });
                        break;
                    case "draw-on":
                        if (assetType === 'svg') {
                            const paths = target.querySelectorAll('path, circle, rect, polyline, polygon, ellipse');
                            tl.set(paths, { strokeDasharray: (i, el) => (el as SVGPathElement).getTotalLength() });
                            tl.fromTo(paths, 
                                { strokeDashoffset: (i, el) => (el as SVGPathElement).getTotalLength(), opacity: 0 },
                                { strokeDashoffset: 0, opacity: 1, duration: dur, ease: ease, stagger: 0.1 * factor }
                            );
                            if (animationSettings.loop) {
                                tl.to(paths, { opacity: 1, duration: 1 });
                            }
                        }
                        break;
                    case "parallax":
                        tl.fromTo(target,
                            { x: -20 * factor, y: -10 * factor, scale: 1.05 },
                            { x: 20 * factor, y: 10 * factor, scale: 0.95, duration: dur, ease: ease }
                        ).to(target, { x: -20 * factor, y: -10 * factor, scale: 1.05, duration: dur, ease: ease });
                        break;
                    case "rotate":
                        tl.to(target, {
                            rotation: 360 * factor,
                            duration: dur,
                            ease: "none"
                        });
                        break;
                }
            });

            return () => ctx.revert();
        });
    }, [view, animationSettings, assetType]);

    // Handle Scrubbing
    const handleScrub = (val: number) => {
        setCurrentTime(val);
        if (timelineRef.current) {
            timelineRef.current.progress(val);
        }
    };

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        if (timelineRef.current) {
            if (isPlaying) timelineRef.current.pause();
            else timelineRef.current.play();
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        processFile(file);
    };

    const processFile = (file: File) => {
        setIsProcessing(true);
        const type = file.type === "image/svg+xml" ? "svg" : "image";
        
        if (type === "svg") {
            const reader = new FileReader();
            reader.onload = (e) => {
                const content = e.target?.result as string;
                setSvgContent(content);
                setAssetUrl(null);
                setAssetType("svg");
                setAnimationSettings(s => ({ ...s, type: "draw-on" }));
                setTimeout(() => {
                    setView("editor");
                    setIsProcessing(false);
                }, 800);
            };
            reader.readAsText(file);
        } else {
            const reader = new FileReader();
            reader.onload = (e) => {
                setAssetUrl(e.target?.result as string);
                setSvgContent(null);
                setAssetType("image");
                setAnimationSettings(s => ({ ...s, type: "ken-burns" }));
                setTimeout(() => {
                    setView("editor");
                    setIsProcessing(false);
                }, 800);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleExport = () => {
        setIsRendering(true);
        setRenderProgress(0);
        
        const interval = setInterval(() => {
            setRenderProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsRendering(false);
                        // In a real implementation, we would trigger a download here
                        alert("Animation rendered successfully! Generating download link...");
                    }, 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) processFile(file);
    };

    if (view === "editor") {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="w-full max-w-6xl bg-white overflow-hidden flex flex-col lg:flex-row h-[700px]">
                    {/* Preview Area (Rendered by GSAP later) */}
                    <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-black/5 bg-[#fcfcfc]">
                        <div className="flex-1 w-full relative flex items-center justify-center p-12">
                            {isRendering && (
                                <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center gap-6 animate-in fade-in duration-300">
                                    <div className="w-64 h-1.5 bg-black/5 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-[#C68E17] transition-all duration-300 ease-out"
                                            style={{ width: `${renderProgress}%` }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-xs font-archivo font-bold text-black uppercase tracking-widest">Rendering Animation</span>
                                        <span className="text-[10px] font-archivo font-medium text-black/40">{renderProgress}% Complete</span>
                                    </div>
                                </div>
                            )}

                            <button 
                                onClick={() => setView("upload")}
                                className="absolute top-4 right-4 p-2 bg-white border border-black/10 rounded-md text-black/50 hover:text-black transition-colors z-20"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="absolute top-4 left-4 flex items-center gap-4 z-20">
                                <button 
                                    onClick={togglePlay}
                                    className="w-10 h-10 rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center text-black/60 hover:text-[#C68E17] transition-colors"
                                >
                                    {isPlaying ? <span className="text-xs font-bold px-1">PAUSE</span> : <Zap className="w-4 h-4 fill-current" />}
                                </button>
                                <div className="px-3 py-1.5 rounded-full bg-black/5 border border-black/5 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#C68E17] animate-pulse" />
                                    <span className="text-[10px] font-archivo font-bold text-black/40 uppercase tracking-widest">
                                        Loop {loopCount} of {animationSettings.loop ? '∞' : '1'}
                                    </span>
                                </div>
                            </div>

                            {assetType === 'svg' && svgContent ? (
                                <div className="relative max-w-full max-h-full rounded-md group">
                                    <div 
                                        ref={assetRef} 
                                        className="will-change-transform flex items-center justify-center max-w-full max-h-[500px]"
                                        dangerouslySetInnerHTML={{ __html: svgContent }}
                                    />
                                </div>
                            ) : assetUrl && (
                                <div className="relative max-w-full max-h-full rounded-md overflow-hidden group">
                                    <div ref={assetRef} className="will-change-transform">
                                        <img src={assetUrl} alt="Asset" className="max-w-full max-h-[500px] object-contain" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Timeline Controls */}
                        <div className="w-full px-8 pb-8 pt-4 bg-white/50 border-t border-black/5 backdrop-blur-sm">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest font-archivo">Timeline Scrubber</span>
                                    <span className="text-[10px] font-archivo font-bold text-black/60">{(currentTime * 100).toFixed(0)}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="1" 
                                    step="0.001"
                                    value={currentTime}
                                    onChange={(e) => handleScrub(parseFloat(e.target.value))}
                                    className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Control Panel (Phase 2 & 3) */}
                    <div className="w-full lg:w-80 p-4 flex flex-col gap-6">
                        <div className="space-y-1">
                            <h2 className="text-lg font-archivo font-semibold text-black">Animation Studio</h2>
                            <p className="text-sm text-black/50 font-archivo leading-tight">Adjust parameters for manual motion.</p>
                        </div>

                        <div className="flex-1 overflow-y-auto scroll-hidden space-y-4">
                            <div className="space-y-4">
                                <span className="text-xs font-medium text-black/60">Pipeline : {assetType} animation</span>
                                    <div className="flex-1">
                                        <div className="text-xs font-medium text-black/60">Status : Ready to animate</div>
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            {/* Preset Selection */}
                            <div className="space-y-3">
                                <span className="text-[10px] font-medium text-black/50 uppercase">Animation Preset</span>
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    {(assetType === 'svg' ? [
                                        { id: "draw-on", label: "Stroke Draw", icon: <Zap className="w-3 h-3" /> },
                                        { id: "pulse", label: "Pulse", icon: <LucideImage className="w-3 h-3" /> },
                                        { id: "float", label: "Gentle Float", icon: <FileCode className="w-3 h-3" /> },
                                        { id: "bounce-in", label: "Bounce In", icon: <Zap className="w-3 h-3" /> }
                                    ] : [
                                        { id: "ken-burns", label: "Ken Burns", icon: <LucideImage className="w-3 h-3" /> },
                                        { id: "pan", label: "Smooth Pan", icon: <ArrowRight className="w-3 h-3" /> },
                                        { id: "parallax", label: "Parallax", icon: <Zap className="w-3 h-3" /> },
                                        { id: "shimmer", label: "Shimmer", icon: <Zap className="w-3 h-3" /> },
                                        { id: "pulse", label: "Pulse", icon: <LucideImage className="w-3 h-3" /> },
                                        { id: "bounce-in", label: "Bounce In", icon: <Zap className="w-3 h-3" /> }
                                    ]).map((preset) => (
                                        <button
                                            key={preset.id}
                                            onClick={() => setAnimationSettings(s => ({ ...s, type: preset.id }))}
                                            className={`p-3 rounded-md border transition-all flex flex-col items-start gap-2 group ${
                                                animationSettings.type === preset.id 
                                                ? "border-[#C68E17] bg-[#C68E17]/5 text-black" 
                                                : "border-black/5 hover:border-black/10 text-black/40 hover:text-black/60"
                                            }`}
                                        >
                                            <div className={`p-1.5 rounded-sm transition-colors ${animationSettings.type === preset.id ? 'bg-[#C68E17] text-white' : 'bg-black/5 group-hover:bg-black/10'}`}>
                                                {preset.icon}
                                            </div>
                                            <span className="text-[12px] font-archivo font-semibold text-left">{preset.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Easing Dropdown */}
                            <div className="space-y-3">
                                <span className="text-[10px] font-medium text-black/50 uppercase">Timing Function</span>
                                <select 
                                    value={animationSettings.easing}
                                    onChange={(e) => setAnimationSettings(s => ({ ...s, easing: e.target.value }))}
                                    className="w-full p-3 rounded-md border border-black/10 bg-black/[0.02] text-xs font-archivo font-semibold outline-none focus:border-[#C68E17] transition-colors"
                                >
                                    <option value="none">Linear (Constant)</option>
                                    <option value="power1.inOut">Ease In-Out (Natural)</option>
                                    <option value="power1.in">Ease In (Accelerate)</option>
                                    <option value="power1.out">Ease Out (Decelerate)</option>
                                    <option value="bounce.out">Bounce Effect</option>
                                    <option value="elastic.out">Spring Physics</option>
                                </select>
                            </div>

                            {/* Intensity Slider */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Intensity</span>
                                    <span className="text-[11px] font-archivo font-bold text-[#C68E17]">{animationSettings.intensity}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="100" 
                                    value={animationSettings.intensity}
                                    onChange={(e) => setAnimationSettings(s => ({ ...s, intensity: parseInt(e.target.value) }))}
                                    className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-2">
                                {/* Duration Slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Duration</span>
                                        <span className="text-[11px] font-archivo font-bold text-[#C68E17]">{animationSettings.duration}s</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0.5" 
                                        max="10" 
                                        step="0.5"
                                        value={animationSettings.duration}
                                        onChange={(e) => setAnimationSettings(s => ({ ...s, duration: parseFloat(e.target.value) }))}
                                        className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                    />
                                </div>

                                {/* Delay Slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Delay</span>
                                        <span className="text-[11px] font-archivo font-bold text-[#C68E17]">{animationSettings.delay}s</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="5" 
                                        step="0.5"
                                        value={animationSettings.delay}
                                        onChange={(e) => setAnimationSettings(s => ({ ...s, delay: parseFloat(e.target.value) }))}
                                        className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                    />
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            <div className="space-y-3">
                                <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Export Configuration</span>
                                <div className="grid grid-cols-2 gap-2">
                                    <select 
                                        value={exportConfig.format}
                                        onChange={(e) => setExportConfig(s => ({ ...s, format: e.target.value }))}
                                        className="p-2 rounded-md border border-black/5 bg-black/[0.02] text-[10px] font-bold outline-none"
                                    >
                                        {['MP4', 'GIF', 'WebM', 'SVG'].map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                    <select 
                                        value={exportConfig.resolution}
                                        onChange={(e) => setExportConfig(s => ({ ...s, resolution: e.target.value }))}
                                        className="p-2 rounded-md border border-black/5 bg-black/[0.02] text-[10px] font-bold outline-none"
                                    >
                                        {['720p', '1080p', '2K'].map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div className="text-[10px] text-black/30 font-archivo text-center">
                                    Est. Size: {exportConfig.resolution === '2K' ? '8.4MB' : exportConfig.resolution === '1080p' ? '3.2MB' : '1.1MB'}
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            {/* Loop Toggle */}
                            <div className="flex items-center justify-between p-3 rounded-lg bg-black/[0.02] border border-black/5">
                                <span className="text-[11px] font-archivo font-bold text-black/60">Infinite Loop</span>
                                <button 
                                    onClick={() => setAnimationSettings(s => ({ ...s, loop: !s.loop }))}
                                    className={`w-10 h-5 rounded-full transition-colors relative ${animationSettings.loop ? 'bg-[#C68E17]' : 'bg-black/10'}`}
                                >
                                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${animationSettings.loop ? 'left-6' : 'left-1'}`} />
                                </button>
                            </div>
                        </div>

                        <button 
                            onClick={handleExport}
                            disabled={isRendering}
                            className="w-full py-3 bg-[#C68E17] text-white rounded-xl font-archivo font-bold text-sm shadow-lg shadow-[#C68E17]/20 flex items-center justify-center gap-2 hover:bg-[#B07D14] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span>{isRendering ? 'Processing...' : 'Export Asset'}</span>
                            <Zap className="w-4 h-4 fill-current" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col items-center p-6 pl-8 pt-4">
            <div className="w-full max-w-5xl flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="space-y-1">
                    <h2 className="text-2xl font-playfair font-medium text-black">Animation Studio</h2>
                    <p className="text-sm text-black/50 font-archivo">
                        Manual Image-to-Motion, Logo Animations, and SVG motion without AI unpredictability.
                    </p>
                </div>
            </div>

            <div className="w-full max-w-6xl flex flex-col items-center">
                {/* Upload Zone */}
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={onDrop}
                    className="w-full aspect-[21/9] max-h-[300px] border-1 border-dashed border-black/10 hover:border-[#C68E17]/10 rounded-xl bg-[#f9f9f9] flex flex-col items-center justify-center gap-6 cursor-pointer group relative overflow-hidden"
                >
                    {isProcessing ? (
                        <div className="flex flex-col items-center gap-4">
                            <Loader2 className="w-8 h-8 text-[#C68E17] animate-spin" />
                            <span className="text-sm font-archivo font-medium text-black/40">Identifying asset type...</span>
                        </div>
                    ) : (
                        <>
                            <div className="absolute inset-0 transition-opacity duration-700 pointer-events-none" />
                            
                            <div className="flex items-center justify-center">
                                <img src="/uploads/upload.svg" alt="Upload" className="w-34 h-22 object-contain" />
                            </div>

                            <div className="text-center space-y-1 z-10">
                                <h3 className="text-md font-archivo font-medium text-black">Drag your PNG, JPG, or SVG logo</h3>
                                <p className="text-sm text-black/30">Maximum file size 25MB. Transparent assets recommended.</p>
                            </div>

                            <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#C68E17] text-white text-sm cursor-pointer font-archivo font-medium">
                                <span>Browse Files</span>
                            </button>
                        </>
                    )}
                    
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept="image/*,.svg" 
                        className="hidden"
                    />
                </div>
            </div>
        </div>
    );
}
