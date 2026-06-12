"use client";

import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ArrowLeft } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";

type ScrapedData = {
    title?: string;
    logo?: string;
    description?: string;
    tagline?: string;
    fonts?: string[];
    colors?: string[];
    screenshot?: string;
    tone?: string[];
    aesthetic?: string[];
};

type ExtractingAssetsProps = {
    extractionUrl: string;
    onComplete?: (data: ScrapedData) => void;
    onDataReady?: (data: ScrapedData) => void;
};

export default function ExtractingAssets({ extractionUrl, onComplete, onDataReady }: ExtractingAssetsProps) {
    const [phase, setPhase] = useState<"initial" | "centered" | "top" | "revealed">("initial");
    const [data, setData] = useState<ScrapedData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDataReady, setIsDataReady] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const [completedSteps, setCompletedSteps] = useState(0);
    const [isCacheHit, setIsCacheHit] = useState(false);
    const analysisStartedRef = useRef(false);


    const steps = [
        "Mapping visual patterns",
        "Capturing the color palette",
        "Analyzing typography hierarchy",
        "Detecting brand personality",
        "Extracting semantic themes",
        "Aesthetic mining complete"
    ];

    useEffect(() => {
        let isMounted = true;

        // Phase sequence
        const timer1 = setTimeout(() => {
            if (isMounted) setPhase("centered");
        }, 100);

        const timerL = setTimeout(() => {
            if (isMounted) setShowLoader(true);
        }, 1100); // 1s after centered starts

        const timer2 = setTimeout(() => {
            if (isMounted) setPhase("top");
        }, 2000);

        // Fetch scraper data
        const fetchData = async () => {
            try {
                // 1. Check Cache First
                const { data: cached, error: cacheError } = await supabaseClient
                    .from("brand_extraction_cache")
                    .select("scraped_data, analysis_data")
                    .eq("url", extractionUrl)
                    .maybeSingle();

                if (cached && !cacheError) {
                    console.log("Extraction cache hit!");
                    const mergedData = {
                        ...cached.scraped_data,
                        ...(cached.analysis_data || {})
                    };
                    setData(mergedData);
                    setIsDataReady(true);
                    setIsCacheHit(true);
                    return; 
                }

                let scraperUrl = process.env.NEXT_PUBLIC_SCRAPER_URL?.trim();

                if (!scraperUrl) {
                    throw new Error("Scraper URL not configured. Please check your .env file.");
                }

                if (!scraperUrl.startsWith('http')) {
                    scraperUrl = `https://${scraperUrl}`;
                }

                // Remove trailing slash and ensure it ends with /api/scrape
                const baseUrl = scraperUrl.replace(/\/$/, "");
                const endpoint = baseUrl.endsWith("/api/scrape") ? baseUrl : `${baseUrl}/api/scrape`;

                console.log("Final Fetching URL:", endpoint);

                const body = JSON.stringify({ url: extractionUrl });
                console.log("Payload:", body);

                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: body
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    console.error("Scraper error response:", errorText);
                    throw new Error(`Extraction failed: ${response.status} ${response.statusText}`);
                }

                if (!isMounted) return;

                const result = await response.json();
                console.log("Scraped data received:", result);

                if (result.success && result.data) {
                    const scrapedData = result.data;
                    setData(scrapedData);
                    setIsDataReady(true);

                    // Insert into cache
                    await supabaseClient
                        .from("brand_extraction_cache")
                        .upsert({ url: extractionUrl, scraped_data: scrapedData }, { onConflict: 'url' });
                } else {
                    throw new Error("Failed to extract brand data from response");
                }
            } catch (err) {
                if (!isMounted) return;
                console.error("Scraping error:", err);
                if (!isDataReady) {
                    setError(err instanceof Error ? err.message : "Something went wrong");
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
            clearTimeout(timer1);
            clearTimeout(timerL);
            clearTimeout(timer2);
        };
    }, [extractionUrl]);

    // Transition to revealed only when data is ready AND top phase is reached
    useEffect(() => {
        if (phase === "top" && isDataReady) {
            const timer = setTimeout(() => {
                setPhase("revealed");
            }, 1200);
            return () => clearTimeout(timer);
        }
    }, [phase, isDataReady]);

    // Start AI Analysis once revealed, or call onDataReady directly on full cache hit
    useEffect(() => {
        if (phase === "revealed" && data && !analysisStartedRef.current) {
            analysisStartedRef.current = true;

            // Full cache hit: tone already present, skip analysis and notify parent directly
            if (data.tone) {
                if (onDataReady) onDataReady(data);
                return;
            }

            const runAnalysis = async () => {

                try {
                    console.log("Revealed phase reached. Triggering Gemini analysis...");
                    const response = await fetch("/api/analyze-brand", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            site_url: extractionUrl,
                            colors: data.colors,
                            fonts: data.fonts,
                            description: data.description
                        })
                    });

                    if (response.ok) {
                        const result = await response.json();
                        if (result.success && result.data) {
                            console.log("Gemini analysis consolidated.");
                            const consolidated = {
                                ...data,
                                tone: result.data.tone,
                                aesthetic: result.data.aesthetic
                            };
                            setData(consolidated);

                            // Update cache with analysis
                            await supabaseClient
                                .from("brand_extraction_cache")
                                .update({
                                    analysis_data: {
                                        tone: result.data.tone,
                                        aesthetic: result.data.aesthetic
                                    }
                                })
                                .eq("url", extractionUrl);

                            // Call onDataReady with the FULL consolidated data for DB insertion
                            if (onDataReady) {
                                onDataReady(consolidated);
                            }

                            // -----------------------------------------------------------------
                            // Trigger Auto-Indexing for Semantic Memory
                            // -----------------------------------------------------------------

                            // Note: We are deferring the actual API call to the parent component
                            // (handleDataReady in page.tsx) to ensure we have the brand_id and user_id context.
                            console.log("Triggering semantic indexing in parent handler...");
                        }
                    }
                } catch (err) {
                    console.error("AI Analysis failed:", err);
                    // Still call onDataReady with partial data if AI fails
                    if (onDataReady) onDataReady(data);
                }
            };
            runAnalysis();
        }
    }, [phase, data?.tone]); // Trigger when phase is revealed and tone is not yet present

    // Transition: revealed checklist steps
    useEffect(() => {
        if (phase === "revealed") {
            const timers: NodeJS.Timeout[] = [];

            // Steps 1 to 5 (5s each)
            for (let i = 1; i <= 5; i++) {
                timers.push(setTimeout(() => {
                    setCompletedSteps(i);
                }, i * 5000));
            }

            // Step 6 (Final one takes 10s after the 5th step)
            timers.push(setTimeout(() => {
                setCompletedSteps(6);
                if (onComplete && data) {
                    timers.push(setTimeout(() => onComplete(data), 2000));
                }
            }, 35000));

            return () => timers.forEach(clearTimeout);
        }
    }, [phase, onComplete, data]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.2, 0.8, 0.2, 1] as const
            }
        },
    };

    if (error) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-white text-center min-h-screen">
                <div className="max-w-md w-full flex flex-col items-center">
                    {/* Failure Visual */}
                    <div className="w-80 h-80 mb-8 flex items-center justify-center">
                        <Image
                            src="/uploads/failed.svg"
                            alt="Extraction failed"
                            width={320}
                            height={320}
                            className="object-contain"
                        />
                    </div>

                    <h2 className="text-3xl font-playfair font-medium text-black mb-4">Mined into a hard rock</h2>
                    <p className="font-archivo text-base text-black/60 mb-2">Service is down temporarily due to issues. We are sorry.</p>
                    
                    <div className="flex flex-col sm:flex-row mt-8">
                        <button
                            onClick={() => window.history.back()}
                            className="flex items-center justify-center gap-2 px-6 py-2 bg-[#C68E17] text-white rounded-lg hover:bg-[#b07d14] transition-all font-archivo font-medium"
                        >
                            <span>Go Back</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-white flex flex-col items-center justify-start py-10 px-4 md:px-12 overflow-y-auto scroll-hidden relative h-full">

            {/* Unified Header & Loader Container */}
            <motion.div
                animate={{
                    minHeight: (phase === "centered" || phase === "initial") ? "80vh" : "12vh",
                    marginBottom: (phase === "centered" || phase === "initial") ? "0rem" : "3rem"
                }}
                transition={{
                    duration: 1.2,
                    ease: [0.65, 0, 0.35, 1] as const
                }}
                className="w-full flex items-center justify-center z-20"
            >
                <div className="flex flex-col items-center gap-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{
                            opacity: phase === "initial" ? 0 : 1,
                            y: phase === "initial" ? 20 : 0,
                            scale: phase === "centered" ? 1.1 : 1,
                        }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut"
                        }}
                        className="text-3xl md:text-4xl lg:text-5xl font-playfair text-black text-center tracking-tight"
                    >
                        Extracting your brand identity
                    </motion.h1>

                    <AnimatePresence>
                        {showLoader && phase !== "revealed" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-2 text-[#C68E17]"
                            >
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="font-archivo text-sm">Deep mining website assets</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            <AnimatePresence>
                {phase === "revealed" && data && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
                    >
                        {/* Card 1: Logo */}
                        <motion.div
                            variants={cardVariants}
                            className="aspect-[3/2] bg-[#f6f6f5] rounded-xl flex items-center justify-center overflow-hidden border border-black/5"
                        >
                            <div className="w-4/5 h-4/5 bg-white rounded-xl flex items-center justify-center shadow-inner p-8">
                                {data.logo && !data.logo.startsWith('<svg') ? (
                                    <div className="relative w-full h-full">
                                        <Image 
                                            src={data.logo} 
                                            alt="Brand Logo" 
                                            fill 
                                            className="object-contain" 
                                            unoptimized
                                        />
                                    </div>
                                ) : data.logo?.startsWith('<svg') ? (
// ...
                                    <div className="max-w-full max-h-full" dangerouslySetInnerHTML={{ __html: data.logo }} />
                                ) : (
                                    <div className="text-6xl font-archivo font-bold text-black flex items-center justify-center">
                                        <span className="text-black">{`{`}</span>
                                        <span className="mx-2">{extractionUrl.split('.')[1]?.charAt(0).toUpperCase() || "B"}</span>
                                        <span className="text-black">{`}`}</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Card 2: Description */}
                        <motion.div
                            variants={cardVariants}
                            className="bg-[#f6f6f5] rounded-xl p-10 border border-black/5 flex items-center"
                        >
                            <p className="font-archivo text-black/70 text-[17px] leading-relaxed">
                                {data.description || "The brand identity focuses on clean lines and modern aesthetics."}
                            </p>
                        </motion.div>

                        {/* Card 3: Link Preview */}
                        <motion.div
                            variants={cardVariants}
                            className="bg-[#f6f6f5] rounded-xl p-6 border border-black/5 flex flex-col justify-center"
                        >
                            <div className="flex items-center gap-3 mb-0 bg-white border border-black/5 rounded-tl-xl rounded-tr-xl px-4 py-2.5 min-w-[150px] w-fit">
                                {data.logo && !data.logo.startsWith('<svg') ? (
                                    <div className="relative w-6 h-6 rounded overflow-hidden">
                                        <Image src={data.logo} alt="" fill className="object-contain" unoptimized />
                                    </div>
                                ) : data.logo?.startsWith('<svg') ? (
                                    <div className="w-6 h-6 rounded flex items-center justify-center overflow-hidden" dangerouslySetInnerHTML={{ __html: data.logo.replace(/width="[^"]*"/, 'width="100%"').replace(/height="[^"]*"/, 'height="100%"') }} />
                                ) : (
                                    <div className="w-6 h-6 bg-[#C68E17] rounded-lg flex items-center justify-center text-[12px] font-bold text-white shadow-lg">
                                        {extractionUrl.split('.')[1]?.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <span className="text-xs font-archivo font-medium text-black truncate max-w-[200px]">
                                    {data.title}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-black/40 bg-[#fbfbfb] border border-black/5 rounded-bl-xl rounded-br-xl rounded-tr-xl px-5 py-4 w-full">
                                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C68E17]" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span className="text-sm font-archivo text-black/60 truncate">{extractionUrl.replace("https://", "")}</span>
                            </div>
                        </motion.div>

                        {/* Tagline & Fonts Column */}
                        <div className="flex flex-col gap-3">
                            {/* Card 4: Tagline */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#f6f6f5] rounded-xl p-10 border border-black/5 flex flex-col justify-start min-h-[180px]"
                            >
                                <span className="font-playfair text-black/50 text-[18px] mb-6 block">Tagline</span>
                                <p className="font-playfair text-2xl font-medium text-black italic leading-tight">
                                    "{data.tagline || "Innovating through design."}"
                                </p>
                            </motion.div>

                            {/* Card: Fonts */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#f6f6f5] rounded-xl p-10 border border-black/5 flex flex-col justify-start"
                            >
                                <span className="font-playfair text-black/50 text-[18px] mb-6 block">Fonts</span>
                                <div className="space-y-5">
                                    {data.fonts && data.fonts.length > 0 ? (
                                        data.fonts.slice(0, 2).map((font, i) => (
                                            <div key={i} className="flex items-center justify-between border-b border-[#333] pb-4 last:border-0 last:pb-1">
                                                <span className="font-archivo text-black text-lg font-medium">{font}</span>
                                            </div>
                                        ))
                                    ) : (
                                        <>
                                            <div className="flex items-center justify-between border-b border-[#333] pb-4">
                                                <span className="font-archivo text-black text-lg font-medium">Inter</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="font-playfair text-black text-lg font-medium">Georgia</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Column 2: Screenshot & Colors */}
                        <div className="flex flex-col gap-3">
                            {/* Card 5: Screenshot */}
                            <motion.div
                                variants={cardVariants}
                                className="aspect-[18/10] bg-[#f6f6f5] rounded-xl flex items-center justify-center overflow-hidden border border-black/5"
                            >
                                <div className="w-full h-full bg-[#f6f6f5] flex items-center justify-center overflow-hidden p-2 rounded-xl shadow-inner relative">
                                    {data.screenshot ? (
                                        <img
                                            src={data.screenshot}
                                            alt="Website Screenshot"
                                            className="w-full h-full object-cover opacity-100 rounded-lg"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-white/50 gap-4 p-8 rounded-2xl">
                                            <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center shadow-sm text-black/20">
                                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <span className="font-archivo text-xs text-[#888] text-center uppercase tracking-tight">Visual snapshot not available</span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Card 7: Colors (Moved here) */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#f6f6f5] rounded-xl p-10 border border-black/5 flex flex-col"
                            >
                                <span className="font-playfair text-black/50 text-[18px] mb-6 block">Colors</span>
                                <div className="grid grid-cols-5 gap-3">
                                    {data.colors && data.colors.length > 0 ? (
                                        data.colors.slice(0, 5).map((color, i) => (
                                            <div key={i} className="flex flex-col gap-3">
                                                <div
                                                    className="w-full aspect-square rounded-md border border-black/10 transition-transform"
                                                    style={{ backgroundColor: color }}
                                                ></div>
                                                <span className="text-[10px] font-archivo text-[#666] text-center uppercase font-medium truncate">
                                                    {color}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-span-5 text-[#444] text-[10px] font-archivo text-center py-4 italic">
                                            No brand colors extracted
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Column 3: Checklist */}
                        <div className="flex flex-col gap-3">
                            {/* Card 6: Checklist */}
                            <motion.div
                                variants={cardVariants}
                                className="bg-[#f6f6f5] rounded-xl p-10 border border-black/5 flex flex-col"
                            >
                                <h3 className="font-playfair text-black/50 text-[18px] mb-8 block">Understanding the brand</h3>
                                <div className="space-y-[25px] flex-1">
                                    {steps.map((step, index) => {
                                        const isCompleted = completedSteps > index;
                                        const isCurrent = completedSteps === index;

                                        return (
                                            <div key={index} className="flex items-center gap-5">
                                                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 ${isCompleted ? "bg-black/5 border border-black/5" : "bg-[#fbfbfb] border border-black/5"
                                                    }`}>
                                                    {isCompleted ? (
                                                        <motion.svg
                                                            initial={{ scale: 0, opacity: 0 }}
                                                            animate={{ scale: 1, opacity: 1 }}
                                                            viewBox="0 0 24 24"
                                                            className="w-4 h-4 text-[#C68E17]"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="3"
                                                        >
                                                            <path d="M20 6L9 17l-5-5" />
                                                        </motion.svg>
                                                    ) : isCurrent ? (
                                                        <Loader2 className="w-4 h-4 text-[#E8AF30] animate-spin" />
                                                    ) : (
                                                        <div className="w-1.5 h-1.5 rounded-full bg-black/10" />
                                                    )}
                                                </div>
                                                <span className={`font-archivo text-[15px] transition-colors duration-500 ${isCompleted ? "text-black/60" : isCurrent ? "text-black" : "text-black/30"
                                                    }`}>
                                                    {step}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

