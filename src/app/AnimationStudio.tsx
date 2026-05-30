"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Zap, LucideImage, FileCode, ArrowRight, Loader2, Play, Pause, ChevronDown, RefreshCcw } from "lucide-react";

const CustomSelect = ({ value, options, onChange, label, className = "" }: { value: string, options: { id: string, label: string }[], onChange: (val: string) => void, label?: string, className?: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={`relative ${className}`} ref={containerRef}>
            {label && <span className="text-[10px] font-medium text-black/40 uppercase mb-2 block">{label}</span>}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-3 pl-4 rounded-lg border border-black/10 bg-black/[0.02] text-[12px] font-archivo font-medium hover:border-black/15 transition-all"
            >
                <span className="text-black">{options.find(o => o.id === value)?.label || value}</span>
                <ChevronDown className={`w-3 h-3 text-black/30 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 py-1 px-1 right-0 mt-1 bg-white border border-black/10 rounded-lg shadow-md z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {options.map((opt) => (
                        <button
                            key={opt.id}
                            onClick={() => { onChange(opt.id); setIsOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-[12px] font-archivo rounded-md transition-colors ${value === opt.id ? 'bg-[#C68E17]/5 text-[#C68E17] font-medium' : 'text-black/70 hover:bg-black/5'}`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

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
        format: "Lottie",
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
                if (!target) return;

                const factor = animationSettings.intensity / 100;
                const dur = animationSettings.duration;
                const ease = animationSettings.easing;

                gsap.set(target, { clearProps: "all" });
                
                // Cleanup any existing shimmer overlays
                const existingShimmers = target.querySelectorAll('.shimmer-overlay');
                existingShimmers.forEach(s => s.remove());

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
                        const shimmer = document.createElement('div');
                        shimmer.className = "shimmer-overlay absolute inset-0 pointer-events-none overflow-hidden z-10 rounded-inherit";
                        // Calculate diagonal for perfect coverage
                        const width = target.clientWidth;
                        const height = target.clientHeight;
                        const diagonal = Math.sqrt(width * width + height * height);
                        
                        shimmer.innerHTML = `<div class="shimmer-sweep bg-gradient-to-r from-transparent via-white/80 to-transparent absolute" style="width: ${diagonal * 0.7}px; height: ${diagonal * 2}px; top: 50%; left: 50%; transform: translate(-150%, -50%) rotate(25deg); filter: blur(25px); mix-blend-mode: plus-lighter;"></div>`;
                        target.appendChild(shimmer);
                        
                        const sweep = shimmer.querySelector('.shimmer-sweep') as HTMLElement;
                        if (sweep) {
                            tl.to(sweep, {
                                x: diagonal * 1.5,
                                duration: dur,
                                ease: "power2.inOut"
                            });
                            if (animationSettings.loop) {
                                tl.set(sweep, { x: -diagonal * 1.5 });
                            }
                        }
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

    const handleExport = async () => {
        setIsRendering(true);
        setRenderProgress(0);
        
        // Step 1: Simulate "Rendering" / Frame Capture
        const interval = setInterval(() => {
            setRenderProgress(prev => {
                if (prev >= 90) {
                    clearInterval(interval);
                    return 90;
                }
                return prev + 5;
            });
        }, 100);

        // Step 2: Prepare the Data
        setTimeout(async () => {
            setRenderProgress(100);
            
            let blob: Blob;
            let fileName: string = `ore-animation-${Date.now()}`;

            if (exportConfig.format === 'Lottie') {
                const base64Asset = assetUrl || `data:image/svg+xml;base64,${btoa(svgContent || '')}`;
                const fps = 30;
                const totalFrames = animationSettings.duration * fps;
                const lottieData = {
                    v: "5.7.1",
                    fr: fps,
                    ip: 0,
                    op: totalFrames,
                    w: 1080,
                    h: 1080,
                    nm: "Ore Animation",
                    assets: [{
                        id: "image_0",
                        w: 1080,
                        h: 1080,
                        u: "",
                        p: base64Asset,
                        e: 1
                    }],
                    layers: [{
                        ddd: 0,
                        ind: 1,
                        ty: 2,
                        nm: "Asset Layer",
                        refId: "image_0",
                        sr: 1,
                        ks: {
                            o: { a: 0, k: 100 },
                            r: { 
                                a: 1, 
                                k: [
                                    { t: 0, s: [0], i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] } },
                                    { t: totalFrames, s: [animationSettings.type === 'rotate' ? 360 : 0] }
                                ] 
                            },
                            p: { 
                                a: 1, 
                                k: [
                                    { t: 0, s: [540, 540, 0], i: { x: [0.833, 0.833, 0.833], y: [0.833, 0.833, 0.833] }, o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 0.167] } },
                                    { t: totalFrames, s: [animationSettings.type === 'ken-burns' ? 560 : 540, animationSettings.type === 'ken-burns' ? 550 : 540, 0] }
                                ]
                            },
                            a: { a: 0, k: [540, 540, 0] },
                            s: { 
                                a: 1, 
                                k: [
                                    { t: 0, s: [100, 100, 100], i: { x: [0.833, 0.833, 0.833], y: [0.833, 0.833, 0.833] }, o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 0.167] } },
                                    { t: totalFrames / 2, s: [animationSettings.type === 'ken-burns' || animationSettings.type === 'pulse' ? 120 : 100, animationSettings.type === 'ken-burns' || animationSettings.type === 'pulse' ? 120 : 100, 100] },
                                    { t: totalFrames, s: [100, 100, 100] }
                                ]
                            }
                        },
                        ao: 0,
                        ip: 0,
                        op: totalFrames,
                        st: 0,
                        bm: 0
                    }]
                };
                blob = new Blob([JSON.stringify(lottieData, null, 2)], { type: 'application/json' });
                fileName += ".json";
            } else if (exportConfig.format === 'SVG') {
                // Generate a standalone animated SVG with CSS keyframes (Transparent)
                const svgBase = assetType === 'svg' ? svgContent : `<image href="${assetUrl}" width="100%" height="100%" />`;
                const animatedSvg = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" style="background: transparent;">
                        <style>
                            @keyframes motion {
                                0% { transform: scale(1); }
                                50% { transform: scale(1.1); }
                                100% { transform: scale(1); }
                            }
                            .animated-target { transform-origin: center; animation: motion ${animationSettings.duration}s infinite; }
                        </style>
                        <g class="animated-target">
                            ${svgBase}
                        </g>
                    </svg>
                `;
                blob = new Blob([animatedSvg], { type: 'image/svg+xml' });
                fileName += ".svg";
            } else {
                // GIF Export (Transparent PNG for quality and asset readiness)
                const canvas = document.createElement('canvas');
                canvas.width = 1080;
                canvas.height = 1080;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.clearRect(0, 0, 1080, 1080);
                    // Draw image at center
                    const drawImg = async () => {
                        return new Promise<void>((resolve) => {
                            const img = new Image();
                            img.crossOrigin = "anonymous";
                            img.onload = () => {
                                const scale = Math.min(800 / img.width, 800 / img.height);
                                const x = (1080 - img.width * scale) / 2;
                                const y = (1080 - img.height * scale) / 2;
                                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
                                resolve();
                            };
                            img.src = assetUrl || `data:image/svg+xml;base64,${btoa(svgContent || '')}`;
                        });
                    };
                    await drawImg();
                }
                
                return new Promise<void>((resolve) => {
                    canvas.toBlob((b) => {
                        if (b) {
                            const url = URL.createObjectURL(b);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = fileName + ".png"; // Use PNG for transparency preservation
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                            URL.revokeObjectURL(url);
                        }
                        setIsRendering(false);
                        resolve();
                    }, 'image/png');
                });
            }

            // Trigger Download (For Lottie/SVG)
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            setTimeout(() => setIsRendering(false), 500);
        }, 2000);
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
                    {/* Preview Area */}
                    <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-black/5 bg-white">
                        <div className="flex-1 w-full relative flex items-center justify-center">
                            {isRendering && (
                                <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center gap-6 animate-in fade-in duration-300">
                                    <div className="w-64 h-1.5 bg-black/5 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-[#C68E17] transition-all duration-300 ease-out"
                                            style={{ width: `${renderProgress}%` }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-sm font-archivo font-semibold text-black">Rendering Animation</span>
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

                            

                            {assetType === 'svg' && svgContent ? (
                                <div className="relative max-w-full max-h-full group p-12">
                                    <div 
                                        ref={assetRef} 
                                        className="will-change-transform flex items-center justify-center max-w-full max-h-[400px]"
                                        dangerouslySetInnerHTML={{ __html: svgContent }}
                                    />
                                </div>
                            ) : assetUrl && (
                                <div className="relative max-w-full max-h-full group p-12">
                                    <div ref={assetRef} className="will-change-transform flex items-center justify-center">
                                        <img src={assetUrl} alt="Asset" className="max-w-full max-h-[400px] object-contain" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Unified Playback Bar (Lottie-style) */}
                        <div className="w-full px-8 py-6 border-t border-black/5 bg-white">
                            <div className="flex items-center gap-6">
                                <button 
                                    onClick={togglePlay}
                                    className="w-10 h-10 rounded-full bg-[#C68E17] text-white flex items-center justify-center"
                                >
                                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                                </button>
                                
                                <div className="flex-1 flex flex-col gap-2">
                                    <div className="flex items-center justify-end">
                                        <span className="text-[12px] font-archivo font-medium text-black">{(currentTime * (animationSettings.duration || 1)).toFixed(2)}s / {animationSettings.duration}s</span>
                                    </div>
                                    <div className="relative h-6 group/scrub">
                                        <input 
                                            type="range" 
                                            min="0" 
                                            max="1" 
                                            step="0.001"
                                            value={currentTime}
                                            onChange={(e) => handleScrub(parseFloat(e.target.value))}
                                            className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                                        />
                                        <div className="h-1.5 w-full bg-[#f4ebe1] rounded-full absolute top-1/2 -translate-y-1/2 overflow-hidden">
                                            <div 
                                                className="h-full bg-[#C68E17]"
                                                style={{ width: `${currentTime * 100}%` }}
                                            />
                                        </div>
                                        <div 
                                            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-[#C68E17] border-2 border-white rounded-full shadow-lg pointer-events-none"
                                            style={{ left: `calc(${currentTime * 100}% - 8px)` }}
                                        />
                                    </div>
                                </div>

                                <button 
                                    onClick={() => handleScrub(0)}
                                    className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black/40 hover:text-black transition-colors"
                                >
                                    <RefreshCcw className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Control Panel */}
                    <div className="w-full lg:w-80 flex flex-col h-full bg-white">
                        <div className="flex-1 overflow-y-auto scroll-hidden p-4 space-y-6">
                            <div className="space-y-1">
                                <h2 className="text-lg font-archivo font-semibold text-black leading-tight">Animation Studio</h2>
                                <p className="text-sm text-black/50 font-archivo leading-tight">Adjust parameters for manual motion.</p>
                            </div>
                            <div className="space-y-4">
                                <span className="text-xs font-medium text-black/60">Pipeline : {assetType} animation</span>
                                    <div className="flex-1">
                                        <div className="text-xs font-medium text-black/60">Status : Ready to animate</div>
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            {/* Preset Selection */}
                            <div className="space-y-4 mb-8">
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
                                                : "border-black/10 hover:border-black/15 text-black/60 hover:text-black/70"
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
                            <CustomSelect 
                                label="Timing Function"
                                value={animationSettings.easing}
                                onChange={(val) => setAnimationSettings(s => ({ ...s, easing: val }))}
                                options={[
                                    { id: "none", label: "Linear (Constant)" },
                                    { id: "power1.inOut", label: "Ease In-Out (Natural)" },
                                    { id: "power1.in", label: "Ease In (Accelerate)" },
                                    { id: "power1.out", label: "Ease Out (Decelerate)" },
                                    { id: "bounce.out", label: "Bounce Effect" },
                                    { id: "elastic.out", label: "Spring Physics" }
                                ]}
                            />

                            {/* Intensity Slider */}
                            <div className="space-y-4 mt-8">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-medium text-black/40 uppercase">Intensity</span>
                                    <span className="text-xs font-archivo font-semibold text-[#C68E17]">{animationSettings.intensity}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="100" 
                                    value={animationSettings.intensity} 
                                    onChange={(e) => setAnimationSettings(s => ({ ...s, intensity: parseInt(e.target.value) }))} 
                                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                    style={{
                                        WebkitAppearance: 'none',
                                        background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${animationSettings.intensity}%, #F4EBE1 ${animationSettings.intensity}%, #F4EBE1 100%)`
                                    }}
                                />

                            </div>

                            <div className="grid grid-cols-2 gap-5 pt-6">
                                {/* Duration Slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-medium text-black/40 uppercase">Duration</span>
                                        <span className="text-xs font-archivo font-semibold text-[#C68E17]">{animationSettings.duration}s</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0.5" 
                                        max="10" 
                                        step="0.5"
                                        value={animationSettings.duration}
                                        onChange={(e) => setAnimationSettings(s => ({ ...s, duration: parseFloat(e.target.value) }))}
                                        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                        style={{
                                            WebkitAppearance: 'none',
                                            background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${(animationSettings.duration / 10) * 100}%, #F4EBE1 ${(animationSettings.duration / 10) * 100}%, #F4EBE1 100%)`
                                        }}
                                    />
                                </div>

                                {/* Delay Slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-medium text-black/40 uppercase">Delay</span>
                                        <span className="text-xs font-archivo font-semibold text-[#C68E17]">{animationSettings.delay}s</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="5" 
                                        step="0.5"
                                        value={animationSettings.delay}
                                        onChange={(e) => setAnimationSettings(s => ({ ...s, delay: parseFloat(e.target.value) }))}
                                        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#C68E17]"
                                        style={{
                                            WebkitAppearance: 'none',
                                            background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${(animationSettings.delay / 5) * 100}%, #F4EBE1 ${(animationSettings.delay / 5) * 100}%, #F4EBE1 100%)`
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            <div className="space-y-3">
                                <span className="text-[10px] font-medium text-black/40 uppercase">Export Configuration</span>
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    <CustomSelect 
                                        value={exportConfig.format}
                                        onChange={(val) => setExportConfig(s => ({ ...s, format: val }))}
                                        options={[
                                            { id: 'Lottie', label: 'Lottie (JSON)' },
                                            { id: 'GIF', label: 'GIF Image' },
                                            { id: 'SVG', label: 'SVG Frame' }
                                        ]}
                                    />
                                    <CustomSelect 
                                        value={exportConfig.resolution}
                                        onChange={(val) => setExportConfig(s => ({ ...s, resolution: val }))}
                                        options={[
                                            { id: '720p', label: 'HD (720p)' },
                                            { id: '1080p', label: 'Full HD (1080p)' },
                                            { id: '2K', label: 'Ultra (2K)' }
                                        ]}
                                    />
                                </div>
                            </div>

                            <div className="h-[1px] bg-black/5" />

                            {/* Loop Toggle */}
                            <div className="flex mt-6 mb-4 items-center justify-between p-3 rounded-lg bg-black/[0.02] border border-black/10">
                                <span className="text-[12px] font-archivo font-medium text-black/80">Infinite Loop</span>
                                <button 
                                    onClick={() => setAnimationSettings(s => ({ ...s, loop: !s.loop }))}
                                    className={`w-10 h-5 rounded-full transition-colors relative ${animationSettings.loop ? 'bg-[#C68E17]' : 'bg-black/10'}`}
                                >
                                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${animationSettings.loop ? 'left-6' : 'left-1'}`} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 pt-0">
                            <button 
                                onClick={handleExport}
                                disabled={isRendering}
                                className="w-full py-3 bg-[#C68E17] text-white rounded-lg font-archivo font-medium text-sm shadow-sm shadow-[#C68E17]/20 flex items-center justify-center hover:bg-[#B07D14] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>{isRendering ? 'Processing...' : 'Export Asset'}</span>
                            </button>
                        </div>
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
