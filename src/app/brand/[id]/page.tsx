"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { Move, Plus, Cog, CreditCard, Mail, LogOut, Trash2, Lightbulb, Star, BarChart3, Hash, FileText, Megaphone, Layout, Package, Shirt, Bell, Quote, BookOpen, ChevronDown, Globe, ArrowUpRight, Maximize, PenTool, ArrowUp, MoreVertical, Monitor, Check, X, Coins, MessageCircle, Loader2, Folders } from "lucide-react";
import { supabaseClient } from "../../../lib/supabaseClient";
import AccountSettingsModal from "../../accountsettings";
import CreateNewModal from "../../createnewmodal";
import CuratedModal from "../../curatedmodal";
import ExtractingAssets from "../../extractingassets";
import NewUserCreateNew from "../../newusercreatenew";
import DeleteWorkspaceModal from "../../deleteworkspacemodal";
import PricingModal from "../../pricingmodal";
import ConsultSidePanel from "../../consultsidepanel";
import Walkthrough from "../../walkthrough";
import Library from "../../library";

export default function BrandDashboardPage() {
    const { id } = useParams();
    const [messages, setMessages] = useState<
        Array<{ type: "user" | "assistant"; content: string }>
    >([]);
    const [input, setInput] = useState("");
    const [authChecking, setAuthChecking] = useState(true);
    const [isThinking, setIsThinking] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [thinkingStage, setThinkingStage] = useState<"thinking" | "extracting" | "creating" | null>(null);
    const [dimensionOpen, setDimensionOpen] = useState(false);
    const [selectedDimension, setSelectedDimension] = useState("Auto (AI decides)");
    const [resolutionOpen, setResolutionOpen] = useState(false);
    const [selectedResolution, setSelectedResolution] = useState("2K");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);
    const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);
    const [isIdeasOpen, setIsIdeasOpen] = useState(false);
    const [isMoreIdeasOpen, setIsMoreIdeasOpen] = useState(false);
    const [isCuratedOpen, setIsCuratedOpen] = useState(false);
    const [isExtracting, setIsExtracting] = useState(false);
    const [extractionUrl, setExtractionUrl] = useState("");
    const [isNewWorkspace, setIsNewWorkspace] = useState(false);
    const [credits, setCredits] = useState(5);
    const [activeIdea, setActiveIdea] = useState<string | null>(null);

    const [workspaces, setWorkspaces] = useState<Array<{ id: string; url: string; title: string; logo?: string }>>([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState<{ id: string; url: string; title: string; logo?: string } | null>(null);
    const [isWorkspaceSelectorOpen, setIsWorkspaceSelectorOpen] = useState(false);
    const [brandData, setBrandData] = useState<any | null>(null);
    const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);

    const [userName, setUserName] = useState<string>("Name");
    const [userEmail, setUserEmail] = useState<string>("example@email.com");
    const [userId, setUserId] = useState<string | null>(null);
    const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
    const accountModalId = useId();
    const createNewModalId = useId();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const deleteModalId = useId();
    const [isPricingOpen, setIsPricingOpen] = useState(false);
    const pricingModalId = useId();
    const [isConsultOpen, setIsConsultOpen] = useState(false);
    const [showWalkthrough, setShowWalkthrough] = useState(false);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const searchParams = useSearchParams();
    const profileRef = useRef<HTMLDivElement | null>(null);
    const workspaceRef = useRef<HTMLDivElement | null>(null);
    const dimensionRef = useRef<HTMLDivElement | null>(null);
    const resolutionRef = useRef<HTMLDivElement | null>(null);
    const libraryRef = useRef<HTMLDivElement | null>(null);
    const timersRef = useRef<NodeJS.Timeout[]>([]);
    const router = useRouter();

    const clearTimers = () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
    };

    useEffect(
        () => () => {
            clearTimers();
        },
        []
    );

    // Protect brand page: require authenticated session
    useEffect(() => {
        let isMounted = true;

        const checkSession = async () => {
            const { data, error } = await supabaseClient.auth.getSession();

            if (error || !data.session) {
                router.replace("/?signin=1");
                return;
            }

            const profile = data.session.user;
            const displayName =
                (profile.user_metadata?.full_name as string | undefined) ||
                (profile.user_metadata?.name as string | undefined) ||
                profile.email ||
                "Name";
            const email = profile.email || "example@email.com";
            setUserName(displayName);
            setUserEmail(email);
            setUserId(profile.id);


            if (isMounted) {
                setAuthChecking(false);
                fetchAllWorkspaces(profile.id);
                if (id) {
                    fetchBrandData(id as string, profile.id);
                }
            }
        };

        void checkSession();

        return () => {
            isMounted = false;
        };
    }, [router, id]);

    // Walkthrough Trigger
    useEffect(() => {
        if (!brandData) return;

        const isNew = searchParams.get("new") === "true";
        const hasSeenWalkthrough = localStorage.getItem("ore_walkthrough_seen");

        if (isNew && !hasSeenWalkthrough) {
            setShowWalkthrough(true);
        }
    }, [brandData, searchParams]);

    useEffect(() => {
        if (!isProfileOpen) return;
        const handler = (e: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [isProfileOpen]);

    useEffect(() => {
        if (!isLibraryOpen) return;
        const handler = (e: MouseEvent) => {
            if (libraryRef.current && !libraryRef.current.contains(e.target as Node)) {
                // If we're not clicking the button itself (handled by the toggle logic), close it
                // Actually, the toggle logic in the button will handle its own case, but we need to prevent 
                // the handler from closing it immediately when we click the button to open it.
                // However, since it's a mousedown handler and the button is a click handler, 
                // we should check if the click target is the button.

                // For simplicity, let's just check if it's outside libraryRef.
                // The button click will toggle the state.
                setIsLibraryOpen(false);
            }
        };
        // Use a small timeout to avoid immediate closure if the click that opened it bubbles up
        const timeout = setTimeout(() => {
            document.addEventListener("mousedown", handler);
        }, 10);
        return () => {
            clearTimeout(timeout);
            document.removeEventListener("mousedown", handler);
        };
    }, [isLibraryOpen]);

    useEffect(() => {
        if (!isWorkspaceSelectorOpen) return;
        const handler = (e: MouseEvent) => {
            if (workspaceRef.current && !workspaceRef.current.contains(e.target as Node)) {
                setIsWorkspaceSelectorOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [isWorkspaceSelectorOpen]);

    useEffect(() => {
        if (!dimensionOpen) return;
        const handler = (e: MouseEvent) => {
            if (dimensionRef.current && !dimensionRef.current.contains(e.target as Node)) {
                setDimensionOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [dimensionOpen]);

    useEffect(() => {
        if (!resolutionOpen) return;
        const handler = (e: MouseEvent) => {
            if (resolutionRef.current && !resolutionRef.current.contains(e.target as Node)) {
                setResolutionOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [resolutionOpen]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
        // Reset input so the same file can be uploaded again if cleared
        e.target.value = "";
    };

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMessage = { type: "user" as const, content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        clearTimers();

        setIsThinking(true);
        setThinkingStage("thinking");

        const extractingTimer = setTimeout(() => setThinkingStage("extracting"), 900);
        const creatingTimer = setTimeout(() => setThinkingStage("creating"), 1800);
        const doneTimer = setTimeout(() => {
            setIsThinking(false);
            setThinkingStage(null);
            setMessages((prev) => [
                ...prev,
                {
                    type: "assistant",
                    content: "Creating your preview now. I’ll surface your brand assets shortly.",
                },
            ]);
        }, 2800);

        timersRef.current.push(extractingTimer, creatingTimer, doneTimer);
    };

    const handleDataReady = async (data: any) => {
        if (userId) {
            try {
                console.log("Consolidated data received. Syncing with Supabase...");

                // Check if exists first
                const { data: existingBrand } = await supabaseClient
                    .from("brands")
                    .select("id")
                    .eq("user_id", userId)
                    .eq("site_url", extractionUrl)
                    .maybeSingle();

                const brandPayload = {
                    user_id: userId,
                    site_url: extractionUrl,
                    logo_url: data.logo,
                    site_title: data.title,
                    tagline: data.tagline,
                    summary: data.description,
                    colors: data.colors?.slice(0, 5),
                    fonts: data.fonts?.slice(0, 2),
                    tone: data.tone,
                    aesthetic: data.aesthetic
                };

                if (existingBrand) {
                    console.log("Updating existing brand...");
                    await supabaseClient
                        .from("brands")
                        .update(brandPayload)
                        .eq("id", existingBrand.id);

                    // Indexing Trigger (Update)
                    void indexBrandData(existingBrand.id, brandPayload);

                } else {
                    console.log("Inserting new brand...");
                    const { data: newBrand, error } = await supabaseClient
                        .from("brands")
                        .insert(brandPayload)
                        .select("id")
                        .single();

                    if (newBrand) {
                        // Indexing Trigger (New)
                        void indexBrandData(newBrand.id, brandPayload);
                    }
                }

                console.log("Brand data successfully persisted.");
            } catch (err) {
                console.error("Supabase sync error:", err);
            }
        }
    };

    const handleExtractionComplete = async (data: any) => {
        console.log("Extraction process complete. Transitioning view...");

        if (userId) {
            // 1. Manually trigger workspace refresh to update the selector list
            void fetchAllWorkspaces(userId);

            // 2. Pre-set brandData so the transition into the dashboard is instant and correct
            if (data) {
                setBrandData({
                    ...data,
                    site_url: extractionUrl,
                    site_title: data.title,
                    logo_url: data.logo,
                    summary: data.description,
                    logo: data.logo,
                    description: data.description,
                    colors: data.colors,
                    fonts: data.fonts,
                    tone: data.tone,
                    aesthetic: data.aesthetic
                });
            }

            // Find the newly created brand to get its ID
            const { data: brand } = await supabaseClient
                .from("brands")
                .select("id")
                .eq("user_id", userId)
                .eq("site_url", extractionUrl)
                .maybeSingle();

            if (brand) {
                // 3. Update selectedWorkspace to the new one
                setSelectedWorkspace({
                    id: brand.id,
                    url: extractionUrl,
                    title: data?.title || extractionUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""),
                    logo: data?.logo
                });

                // 4. Redirect to the new workspace URL
                router.push(`/brand/${brand.id}`);
            }
        }

        setIsNewWorkspace(false);
        setIsExtracting(false);
    };

    const fetchAllWorkspaces = async (uid: string) => {
        if (!uid) return;

        try {
            console.log("Fetching all workspaces from Supabase...");
            const { data, error } = await supabaseClient
                .from("brands")
                .select("id, site_url, logo_url, tagline, site_title")
                .eq("user_id", uid);

            if (error) {
                console.error("Error fetching workspaces:", error);
            } else if (data) {
                const mappedWorkspaces = data.map(brand => ({
                    id: brand.id,
                    url: brand.site_url,
                    title: brand.site_title || brand.site_url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
                    logo: brand.logo_url
                }));
                setWorkspaces(mappedWorkspaces);

                // Update selectedWorkspace based on URL ID
                const current = mappedWorkspaces.find(ws => ws.id === id);
                if (current) {
                    setSelectedWorkspace(current);
                }
            }
        } catch (err) {
            console.error("Unexpected error fetching workspaces:", err);
        }
    };

    const fetchBrandData = async (brandId: string, uid: string) => {
        if (!uid || !brandId) return;

        try {
            console.log(`Fetching brand data for ID ${brandId}...`);
            const { data, error } = await supabaseClient
                .from("brands")
                .select("*")
                .eq("user_id", uid)
                .eq("id", brandId)
                .single();

            if (error) {
                console.error("Error fetching brand data:", error);
            } else if (data) {
                setBrandData({
                    ...data,
                    title: data.site_title,
                    logo: data.logo_url,
                    description: data.summary,
                    colors: typeof data.colors === 'string' ? JSON.parse(data.colors) : data.colors,
                    fonts: typeof data.fonts === 'string' ? JSON.parse(data.fonts) : data.fonts,
                    tone: typeof data.tone === 'string' ? JSON.parse(data.tone) : data.tone,
                    aesthetic: typeof data.aesthetic === 'string' ? JSON.parse(data.aesthetic) : data.aesthetic,
                });
            }
        } catch (err) {
            console.error("Unexpected error fetching brand data:", err);
        }
    };

    const indexBrandData = async (brandId: string, payload: any) => {
        console.log("Triggering semantic indexing for brand:", brandId);
        try {
            // prepare chunks
            const chunks = [];

            if (payload.site_title) chunks.push({ text: `Brand Name: ${payload.site_title}`, metadata: { type: 'identity' } });
            if (payload.tagline) chunks.push({ text: `Tagline: ${payload.tagline}`, metadata: { type: 'identity' } });
            if (payload.summary) chunks.push({ text: `Description: ${payload.summary}`, metadata: { type: 'summary' } });

            if (payload.colors && Array.isArray(payload.colors)) {
                chunks.push({ text: `Primary Colors: ${payload.colors.join(", ")}`, metadata: { type: 'visuals' } });
            }

            if (payload.fonts && Array.isArray(payload.fonts)) {
                chunks.push({ text: `Typography: ${payload.fonts.join(", ")}`, metadata: { type: 'visuals' } });
            }

            if (payload.tone && Array.isArray(payload.tone)) {
                chunks.push({ text: `Brand Voice/Tone: ${payload.tone.join(", ")}`, metadata: { type: 'strategy' } });
            }

            if (payload.aesthetic && Array.isArray(payload.aesthetic)) {
                chunks.push({ text: `Visual Aesthetic: ${payload.aesthetic.join(", ")}`, metadata: { type: 'strategy' } });
            }

            await fetch("/api/brand/index", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    brand_id: brandId,
                    content: chunks
                })
            });
            console.log("Indexing request sent.");
        } catch (e) {
            console.error("Indexing failed:", e);
        }
    };

    const handleDeleteWorkspace = async () => {
        const targetId = typeof id === 'string' ? id : id?.[0];

        if (!userId || !targetId) {
            return;
        }

        try {
            const { error, count } = await supabaseClient
                .from("brands")
                .delete({ count: 'exact' })
                .eq("id", targetId)
                .eq("user_id", userId);

            if (error) {
                console.error("Error deleting workspace:", error);
                alert("Failed to delete workspace. Please try again.");
            } else {
                setIsDeleteModalOpen(false);

                // Refresh workspaces list
                void fetchAllWorkspaces(userId);

                // Determine redirect target
                const remaining = workspaces.filter(ws => ws.id !== targetId);
                if (remaining.length > 0) {
                    router.push(`/brand/${remaining[0].id}`);
                } else {
                    router.push("/brand");
                }
            }
        } catch (err) {
            console.error("Unexpected error in handleDeleteWorkspace:", err);
        }
    };

    const handleChoiceClick = async (topic: string, type: 'idea' | 'aesthetic' = 'idea') => {
        if (!brandData) return;

        if (type === 'aesthetic') {
            setIsCuratedOpen(false);
            const aestheticPrompts: Record<string, string> = {
                "Streetwear Merch": "Modern streetwear collection featuring oversized silhouettes—hoodies, graphic tees, and utility jackets. Stylized in muted tones with bold, high-contrast brand accents. Authentic lifestyle photography with natural lighting, candid angles, and soft focus on premium fabric textures. Composition involves multiple subjects for a dynamic, commercial look.",
                "Premium Editorial": "A cinematic fashion editorial with the weight of a high-end magazine cover. Highly symbolic and atmospheric, using architectural shadows and raw natural light to create a powerful visual metaphor. Infused with subtle film grain, emotional depth, and a gallery-worthy presence that captures attention through sophisticated restraint.",
                "Elevated Brand Identity": "Sophisticated minimalist studio capture of brand collateral. Focus on tangible textures like embossed paper and foil-stamped cards. Clean architectural lines, soft diffused daylight, and a precise, balanced layout. Demonstrates professional identity systems with an emphasis on material luxury and design clarity.",
                "Epic Landscape": "An aspirational 3D visualization featuring the brand's iconic symbol suspended in mid-air above a majestic natural vista. The logo is rendered with dimensional depth and a polished finish that catches the ambient sunlight. Below lies a grand landscape—perhaps jagged mountain peaks or rolling desert dunes—that echoes the brand's character. The atmosphere is awe-inspiring and otherworldly.",
                "Wax Stamp": "A tactile, photorealistic wax seal captured in a macro studio shot. The brand's icon is deeply embossed into the solid-colored wax. The seal features an authentic hand-pressed look with characterful, irregular edges and a slight organic drip. Caught in soft, directional light, the semi-glossy surface feels physical and handcrafted. Simple, elegant, and timeless.",
                "Organic Essentials": "A serene composition of sustainable products nestled in a raw, organic environment. Textures of reclaimed wood, natural linen, and matte ceramics. Sunlight filters through soft foliage, creating a grounded and eco-conscious atmosphere. Focus on purity, wellness, and a connection to the earth."
            };
            setInput(aestheticPrompts[topic] || topic);
            return;
        }

        setIsGenerating(true);
        setActiveIdea(topic);
        // We still keep isThinking for some UI logic if needed, but the main feedback is activeIdea
        setIsThinking(true);
        setThinkingStage("thinking");

        try {
            const response = await fetch("/api/brand/generate-prompt", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    brandData,
                    type,
                    topic
                })
            });

            if (!response.ok) throw new Error("Failed to generate prompt");

            const data = await response.json();
            if (data.prompt) {
                setInput(data.prompt);
            }
        } catch (err) {
            console.error("Choice click error:", err);
            setMessages(prev => [
                ...prev,
                {
                    type: "assistant",
                    content: "Sorry, I ran into an issue generating that prompt. Please try again."
                }
            ]);
        } finally {
            setIsGenerating(false);
            setActiveIdea(null);
            setIsThinking(false);
            setThinkingStage(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage();
    };

    if (authChecking) {
        return null;
    }

    return (
        <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
            {/* Left Chat Section */}
            {!isExtracting && (
                <div className="w-full md:w-[320px] flex flex-col border-r border-[#aeaeae]/20 bg-[#000]">
                    {/* Header */}
                    <div className="flex items-center justify-between pl-4 pr-3 pt-3 pb-3">
                        <Link href="/brand" className="flex items-center gap-3">
                            <Image
                                src="/icon.png"
                                alt="Ore logo"
                                width={24}
                                height={24}
                                className="h-6 w-6 rounded-md"
                            />
                            <span className="font-archivo text-lg font-semibold text-[#fff]">Ore</span>
                        </Link>
                    </div>

                    <div className="flex-1 flex flex-col overflow-y-auto scroll-hidden px-5 py-8">
                        {brandData ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
                                {/* URL */}
                                <div className="space-y-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <a
                                            href={brandData.site_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-archivo text-lg font-medium text-white hover:text-[#C68E17] transition-colors truncate flex items-center gap-1 group/url flex-1"
                                        >
                                            <span>{brandData.site_url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                                            <ArrowUpRight className="w-4 h-4 opacity-0 translate-y-1 translate-x-0 group-hover/url:opacity-100 group-hover/url:translate-y-0 group-hover/url:translate-x-0 transition-all duration-300" />
                                        </a>
                                        <div className="relative group/library" ref={libraryRef}>
                                            <button
                                                onClick={() => setIsLibraryOpen(!isLibraryOpen)}
                                                className={`p-1.5 rounded-md transition-colors ${isLibraryOpen ? 'bg-[#1a1a1a] text-white' : 'hover:bg-[#1a1a1a] hover:text-white'
                                                    }`}
                                            >
                                                <Folders className={`w-4 h-4 transition-colors ${isLibraryOpen ? 'text-white' : 'text-[#888]'}`} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-[4px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover/library:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Library
                                            </div>

                                            {/* Library Floating Box */}
                                            <Library isOpen={isLibraryOpen} onClose={() => setIsLibraryOpen(false)} />
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <p className="font-archivo text-sm text-[#ccc] leading-relaxed line-clamp-6">
                                        {brandData.description}
                                    </p>
                                    {brandData.description?.length > 300 && (
                                        <button className="text-[#C68E17] text-xs font-medim hover:underline">
                                            read more
                                        </button>
                                    )}
                                </div>

                                {/* Tagline */}
                                <div className="space-y-3 group/edit">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-[#888] uppercase tracking-[0.2em]">Tagline</span>
                                        <PenTool className="w-3.5 h-3.5 text-[#fff] opacity-0 group-hover/edit:opacity-100 transition-opacity cursor-pointer" />
                                    </div>
                                    <p className="font-archivo text-sm text-white font-medium leading-relaxed">
                                        "{brandData.tagline || "No tagline available"}"
                                    </p>
                                </div>

                                {/* Logo */}
                                <div className="space-y-4">
                                    <span className="text-[10px] font-bold text-[#888] uppercase tracking-[0.2em]">Logo</span>
                                    <div className="aspect-[3/2] bg-[#111] rounded-xl flex items-center justify-center p-4 border border-[#222] shadow-inner overflow-hidden relative group/logo">
                                        {brandData.logo ? (
                                            brandData.logo.startsWith('<svg') ? (
                                                <div
                                                    className="w-full h-full flex items-center justify-center child-svg-contain transition-all duration-200 group-hover/logo:blur-sm"
                                                    dangerouslySetInnerHTML={{ __html: brandData.logo }}
                                                />
                                            ) : (
                                                <img
                                                    src={brandData.logo}
                                                    alt="Brand Logo"
                                                    className="max-w-full max-h-full object-contain transition-all duration-200 group-hover/logo:blur-sm"
                                                />
                                            )
                                        ) : (
                                            <Globe className="w-12 h-12 text-[#222]" />
                                        )}

                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-all duration-300">
                                            <div className="flex bg-white rounded-lg shadow-xl overflow-hidden pointer-events-auto">
                                                <button
                                                    onClick={() => setIsLogoModalOpen(true)}
                                                    className="flex items-center gap-2 px-4 py-2 text-black hover:bg-gray-100 transition-colors border-r border-gray-200"
                                                >
                                                    <Maximize className="w-3.5 h-3.5" />
                                                    <span className="text-sm font-semibold">View</span>
                                                </button>
                                                <button className="flex items-center gap-2 px-4 py-2 text-black hover:bg-gray-100 transition-colors">
                                                    <PenTool className="w-3.5 h-3.5" />
                                                    <span className="text-sm font-semibold">Change</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Colors */}
                                <div className="space-y-4 group/edit">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-[#888] uppercase tracking-[0.2em]">Colors</span>
                                        <PenTool className="w-3.5 h-3.5 text-[#fff] opacity-0 group-hover/edit:opacity-100 transition-opacity cursor-pointer" />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {brandData.colors?.slice(0, 5).map((color: string, i: number) => (
                                            <div key={i} className="flex flex-col items-center gap-1">
                                                <div
                                                    className="w-10 h-10 rounded-lg border border-[#333] shadow-sm"
                                                    style={{ backgroundColor: color }}
                                                    title={color}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Fonts */}
                                <div className="space-y-4 group/edit">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Fonts</span>
                                        <PenTool className="w-3.5 h-3.5 text-[#fff] opacity-0 group-hover/edit:opacity-100 transition-opacity cursor-pointer" />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {brandData.fonts?.slice(0, 2).map((font: string, i: number) => (
                                            <div
                                                key={i}
                                                className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333] rounded-lg text-[11px] font-archivo text-[#ccc] hover:border-[#444] hover:text-white transition-all cursor-default"
                                            >
                                                {font}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Tone */}
                                <div className="space-y-4 group/edit">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Tone</span>
                                        <PenTool className="w-3.5 h-3.5 text-[#fff] opacity-0 group-hover/edit:opacity-100 transition-opacity cursor-pointer" />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {brandData.tone?.map((tag: string, i: number) => (
                                            <div
                                                key={i}
                                                className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333] rounded-lg text-[11px] font-archivo text-[#ccc] hover:border-[#444] hover:text-white transition-all cursor-default"
                                            >
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Aesthetic */}
                                <div className="space-y-4 group/edit">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Aesthetic</span>
                                        <PenTool className="w-3.5 h-3.5 text-[#fff] opacity-0 group-hover/edit:opacity-100 transition-opacity cursor-pointer" />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {brandData.aesthetic?.map((tag: string, i: number) => (
                                            <div
                                                key={i}
                                                className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333] rounded-lg text-[11px] font-archivo text-[#ccc] hover:border-[#444] hover:text-white transition-all cursor-default"
                                            >
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30">
                                <div className="mb-6">
                                    <Image
                                        src="/icon.png"
                                        alt="Ore logo"
                                        width={48}
                                        height={48}
                                        className="mx-auto grayscale"
                                    />
                                </div>
                                <p className="font-archivo text-sm text-[#fff]">
                                    Loading brand assets
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Right Main Section */}
            <div className="flex-1 flex flex-col bg-[#000] relative">
                {/* Top Bar */}
                {!isExtracting && (
                    <div className="relative z-20 flex items-center justify-between pl-4 pr-3 pt-2 pb-2">
                        <div className="flex items-center gap-4">
                            {/* Workspace Selector */}
                            {workspaces.length > 0 && (
                                <div className="relative" ref={workspaceRef}>
                                    <button
                                        onClick={() => setIsWorkspaceSelectorOpen(!isWorkspaceSelectorOpen)}
                                        className="flex items-center gap-3 px-4 py-2 bg-[#111] border border-[#222] rounded-lg hover:bg-[#1a1a1a] transition-all group"
                                    >
                                        {selectedWorkspace?.logo ? (
                                            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center bg-white/10 p-0.5">
                                                <img src={selectedWorkspace.logo} alt="" className="w-full h-full object-contain" />
                                            </div>
                                        ) : (
                                            <Globe className="w-4 h-4 text-[#C68E17]" />
                                        )}
                                        <span className="text-sm font-archivo text-white max-w-[150px] truncate">
                                            {selectedWorkspace?.url.replace(/^https?:\/\//, "").replace(/\/$/, "") || "Select Workspace"}
                                        </span>
                                        <ChevronDown className={`w-4 h-4 text-[#888] transition-transform duration-200 ${isWorkspaceSelectorOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    {isWorkspaceSelectorOpen && (
                                        <div className="absolute top-full left-0 mt-1 w-60 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg shadow-[0_12px_40px_rgba(0,0,0,0.6)] py-1 z-50 overflow-hidden">
                                            <div className="px-3 py-0 border-b border-[#1f1f1f] mb-1">
                                                <span className="text-[8px] font-bold text-[#666] uppercase tracking-wider">Your Workspaces</span>
                                            </div>
                                            <div className="max-h-60 overflow-y-auto custom-scrollbar p-1 space-y-1">
                                                {workspaces.map((ws) => (
                                                    <button
                                                        key={ws.id}
                                                        onClick={() => {
                                                            setIsWorkspaceSelectorOpen(false);
                                                            router.push(`/brand/${ws.id}`);
                                                        }}
                                                        className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-[#1a1a1a] rounded-sm transition-colors text-left ${id === ws.id ? "bg-[#1a1a1a]" : ""}`}
                                                    >
                                                        {ws.logo ? (
                                                            <div className="w-6 h-6 rounded overflow-hidden flex items-center justify-center bg-white/10 p-0.5 flex-shrink-0">
                                                                <img src={ws.logo} alt="" className="w-full h-full object-contain" />
                                                            </div>
                                                        ) : (
                                                            <div className="w-6 h-6 bg-[#222] rounded flex items-center justify-center flex-shrink-0">
                                                                <Globe className="w-3.5 h-3.5 text-[#888]" />
                                                            </div>
                                                        )}
                                                        <div className="flex flex-col min-w-0">
                                                            <span className="text-[12px] font-archivo text-white truncate font-medium">{ws.title}</span>
                                                            <span className="text-[10px] font-archivo text-[#666] truncate">{ws.url.replace(/^https?:\/\//, "")}</span>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Direct Delete Workspace Button */}
                            {!isExtracting && workspaces.length > 0 && (
                                <button
                                    onClick={() => setIsDeleteModalOpen(true)}
                                    className="flex items-center gap-2 px-2.5 py-2.5 text-red-500/60 hover:text-red-500 hover:bg-red-500/20 rounded-lg transition-all group"
                                >
                                    <Trash2 className="w-4 h-4 transition-colors group-hover:text-red-500" />
                                </button>
                            )}
                        </div>
                        <div className="flex items-center gap-5" ref={profileRef}>
                            <button
                                onClick={() => setIsPricingOpen(true)}
                                className="flex items-center gap-2 px-3 py-[6px] bg-[#1a1a1a] border border-[#333] rounded-lg shadow-sm hover:bg-[#222] transition-colors"
                            >
                                <Coins className="w-3.5 h-3.5 text-[#fff]" />
                                <div className="flex items-center gap-1 font-archivo text-sm">
                                    <span className="font-semibold text-white">{credits}</span>
                                    <span className="text-[#888]">credits</span>
                                </div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsConsultOpen(true)}
                                className="flex items-center gap-1.5 font-archivo text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors"
                            >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Consult</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsCreateNewOpen(true)}
                                className="flex items-center gap-1 font-archivo text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Create New</span>
                            </button>
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setIsProfileOpen((prev) => !prev)}
                                    className="h-9 w-9 mt-2 rounded-full overflow-hidden border border-[#C68E17]/50 bg-[#111]"
                                    aria-haspopup="menu"
                                    aria-expanded={isProfileOpen}
                                >
                                    <Image
                                        src="/uploads/pfp.webp"
                                        alt="Profile"
                                        width={38}
                                        height={38}
                                        className="h-full w-full mt-[3px] object-cover"
                                        priority
                                    />
                                </button>
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-3 w-72 rounded-xl border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition duration-150 ease-out origin-top-right opacity-100 scale-100 z-50">
                                        <div className="px-4 py-3 border-b border-[#1f1f1f]">
                                            <div className="font-archivo text-sm font-semibold text-white">{userName}</div>
                                            <div className="font-archivo text-xs text-[#9a9a9a]">{userEmail}</div>
                                        </div>
                                        <div className="py-1 px-1">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    setIsAccountOpen(true);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <Cog className="w-4 h-4 text-[#cfcfcf]" /> Account Settings
                                            </button>
                                            <button
                                                type="button"
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <CreditCard className="w-4 h-4 text-[#cfcfcf]" /> Manage Subscription
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => window.open("https://discord.gg/MdKNgxwMHg", "_blank")}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <DiscordIcon className="w-4 h-4 text-[#cfcfcf]" /> Contact on Discord
                                            </button>
                                            <button
                                                type="button"
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-[#e54646] hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <LogOut className="w-4 h-4" /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Preview Area */}
                {!isExtracting ? (
                    <div className="flex-1 flex items-center justify-center p-8 relative">
                        <div className="text-center">
                            <div className="mb-6 opacity-20">
                                <Image
                                    src="/icon.png"
                                    alt="Ore logo"
                                    width={120}
                                    height={120}
                                    className="h-30 w-30 mx-auto"
                                />
                            </div>
                            <p className="font-archivo text-lg text-[#666]">
                                Your preview will appear here
                            </p>
                        </div>
                    </div>
                ) : null}

                {/* Floating Input Area */}
                {!isNewWorkspace && !isExtracting && (
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-0 z-50">
                        <div className="bg-[#0f0f0f] backdrop-blur-xl border border-[#444] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-3">
                            {isIdeasOpen && (
                                <div className="mb-3 flex items-start gap-2 border-b border-[#333]/50 pb-2">
                                    <div className="flex-1 flex overflow-x-auto gap-2 scroll-hidden">
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Infographic")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Infographic" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Infographic" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Infographic" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <BarChart3 className="w-3.5 h-3.5" />} Infographic
                                        </button>
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Social Post")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Social Post" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Social Post" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Social Post" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Hash className="w-3.5 h-3.5" />} Social Post
                                        </button>
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Blog Header")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Blog Header" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Blog Header" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Blog Header" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />} Blog Header
                                        </button>
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Ad")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Ad" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Ad" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Ad" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Megaphone className="w-3.5 h-3.5" />} Ad
                                        </button>
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Profile Banner")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Profile Banner" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Profile Banner" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Profile Banner" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Layout className="w-3.5 h-3.5" />} Profile Banner
                                        </button>
                                        <button
                                            disabled={isGenerating}
                                            onClick={() => handleChoiceClick("Editorial")}
                                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] transition-colors flex-shrink-0 text-xs flex items-center gap-2 ${activeIdea === "Editorial" ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'} ${isGenerating && activeIdea !== "Editorial" ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {activeIdea === "Editorial" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <BookOpen className="w-3.5 h-3.5" />} Editorial
                                        </button>
                                    </div>
                                    <div className="relative flex-shrink-0">
                                        <button
                                            onClick={() => setIsMoreIdeasOpen(!isMoreIdeasOpen)}
                                            className={`whitespace-nowrap px-[9.5px] py-1.5 rounded-lg border border-[#333] text-xs flex items-center gap-2 transition-colors ${isMoreIdeasOpen ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'}`}
                                        >
                                            <Plus className="w-3.5 h-3.5" /> More
                                        </button>
                                        {isMoreIdeasOpen && (
                                            <div className="absolute bottom-full right-0 mb-2 w-48 bg-[#1a1a1a] border border-[#333] rounded-xl flex flex-col p-1 z-50 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">

                                                <button
                                                    disabled={isGenerating}
                                                    onClick={() => {
                                                        handleChoiceClick("Product Shot");
                                                        setIsMoreIdeasOpen(false);
                                                    }}
                                                    className={`text-left w-full px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${activeIdea === "Product Shot" ? 'bg-[#2a2a2a] text-white' : 'text-[#ccc] hover:bg-[#2a2a2a] hover:text-white'} ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    {activeIdea === "Product Shot" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Package className="w-3.5 h-3.5" />} Product Shot
                                                </button>
                                                <button
                                                    disabled={isGenerating}
                                                    onClick={() => {
                                                        handleChoiceClick("Merchandise");
                                                        setIsMoreIdeasOpen(false);
                                                    }}
                                                    className={`text-left w-full px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${activeIdea === "Merchandise" ? 'bg-[#2a2a2a] text-white' : 'text-[#ccc] hover:bg-[#2a2a2a] hover:text-white'} ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    {activeIdea === "Merchandise" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Shirt className="w-3.5 h-3.5" />} Merchandise
                                                </button>
                                                <button
                                                    disabled={isGenerating}
                                                    onClick={() => {
                                                        handleChoiceClick("Announcement");
                                                        setIsMoreIdeasOpen(false);
                                                    }}
                                                    className={`text-left w-full px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${activeIdea === "Announcement" ? 'bg-[#2a2a2a] text-white' : 'text-[#ccc] hover:bg-[#2a2a2a] hover:text-white'} ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    {activeIdea === "Announcement" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bell className="w-3.5 h-3.5" />} Announcement
                                                </button>
                                                <button
                                                    disabled={isGenerating}
                                                    onClick={() => {
                                                        handleChoiceClick("Quote Card");
                                                        setIsMoreIdeasOpen(false);
                                                    }}
                                                    className={`text-left w-full px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${activeIdea === "Quote Card" ? 'bg-[#2a2a2a] text-white' : 'text-[#ccc] hover:bg-[#2a2a2a] hover:text-white'} ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    {activeIdea === "Quote Card" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Quote className="w-3.5 h-3.5" />} Quote Card
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="space-y-2">
                                <div>
                                    <textarea
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && e.ctrlKey) {
                                                e.preventDefault();
                                                sendMessage();
                                            }
                                        }}
                                        placeholder="Posters, merch, designs, anything..."
                                        rows={3}
                                        className="w-full font-archivo bg-[#262626] backdrop-blur-sm border border-[#2a2a2a] rounded-lg px-4 py-3 text-sm text-white placeholder:text-[#888] focus:outline-none focus:border-[#C68E17]/20 transition-colors resize-none shadow-[0_8px_30px_rgba(0,0,0,0.4)] custom-scrollbar"
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <div className="relative group">
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleImageUpload}
                                                accept="image/*"
                                                className="hidden"
                                            />
                                            {selectedImage ? (
                                                <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#C68E17]/30 group/img">
                                                    <img
                                                        src={selectedImage}
                                                        alt="Upload preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedImage(null)}
                                                        className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity"
                                                    >
                                                        <X className="w-4 h-4 text-white" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => fileInputRef.current?.click()}
                                                        className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] transition-colors text-[#888] hover:text-white"
                                                        aria-label="Add Assets"
                                                    >
                                                        <Plus className="w-4 h-4" strokeWidth={2} />
                                                    </button>
                                                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                        Add Assets
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                        <div className="relative group">
                                            <button
                                                type="button"
                                                onClick={() => setIsIdeasOpen(!isIdeasOpen)}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${isIdeasOpen ? 'bg-[#1a1a1a] text-white' : 'hover:bg-[#1a1a1a] text-[#888] hover:text-white'}`}
                                                aria-label="Ideas"
                                            >
                                                <Lightbulb className="w-4 h-4" strokeWidth={2} fill={isIdeasOpen ? "currentColor" : "none"} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Ideas
                                            </div>
                                        </div>
                                        <div className="relative group">
                                            <button
                                                type="button"
                                                onClick={() => setIsCuratedOpen(true)}
                                                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] transition-colors text-[#888] hover:text-white"
                                                aria-label="Star"
                                            >
                                                <Star className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Curated Aesthetics
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {/* Resolution Selector */}
                                        <div className="relative" ref={resolutionRef}>
                                            <button
                                                type="button"
                                                onClick={() => setResolutionOpen((prev) => !prev)}
                                                className="font-archivo text-xs text-[#aaa] px-3 py-2 hover:bg-[#1a1a1a] rounded-lg transition-colors flex items-center gap-1.5"
                                                aria-haspopup="listbox"
                                                aria-expanded={resolutionOpen}
                                            >
                                                <Monitor className="w-3.5 h-3.5" />
                                                <span>{selectedResolution}</span>
                                                <ChevronDown className={`w-3 h-3 transition-transform ${resolutionOpen ? "rotate-180" : ""}`} />
                                            </button>
                                            {resolutionOpen && (
                                                <div className="absolute bottom-full left-0 mb-2 w-48 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)] overflow-hidden">
                                                    <div className="py-1 px-1">
                                                        {[
                                                            { label: "2K", credits: "1 credit" },
                                                            { label: "4K", credits: "2 credits", plus: true },
                                                        ].map((item) => (
                                                            <button
                                                                key={item.label}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedResolution(item.label);
                                                                    setResolutionOpen(false);
                                                                }}
                                                                className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${selectedResolution === item.label ? "text-[#C68E17]" : "text-[#ccc]"
                                                                    }`}
                                                                role="option"
                                                                aria-selected={selectedResolution === item.label}
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <span className="font-medium">
                                                                        {item.label}
                                                                    </span>
                                                                    {item.plus && (
                                                                        <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-wider">
                                                                            Plus
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[11px] text-[#666]">
                                                                        {item.credits}
                                                                    </span>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Dimension Selector */}
                                        <div className="relative" ref={dimensionRef}>
                                            <button
                                                type="button"
                                                onClick={() => setDimensionOpen((prev) => !prev)}
                                                className="font-archivo text-xs text-[#aaa] px-3 py-2 hover:bg-[#1a1a1a] rounded-lg transition-colors flex items-center gap-1.5"
                                                aria-haspopup="listbox"
                                                aria-expanded={dimensionOpen}
                                            >
                                                <Move className="w-3.5 h-3.5" />
                                                <span>{selectedDimension}</span>
                                                <ChevronDown className={`w-3 h-3 transition-transform ${dimensionOpen ? "rotate-180" : ""}`} />
                                            </button>
                                            {dimensionOpen && (
                                                <div className="absolute bottom-full right-0 mb-2 w-48 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
                                                    <div className="max-h-72 overflow-y-auto scroll-hidden py-1 px-1">
                                                        {[
                                                            "Square (1:1)",
                                                            "Portrait (2:3)",
                                                            "Portrait (3:4)",
                                                            "Social (4:5)",
                                                            "Mobile (9:16)",
                                                            "Landscape (3:2)",
                                                            "Landscape (4:3)",
                                                            "Classic (5:4)",
                                                            "Widescreen (16:9)",
                                                            "Cinematic (21:9)",
                                                            "Auto (AI decides)",
                                                        ].map((item) => (
                                                            <button
                                                                key={item}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedDimension(item);
                                                                    setDimensionOpen(false);
                                                                }}
                                                                className={`w-full text-left rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${selectedDimension === item ? "text-[#C68E17]" : "text-[#ccc]"
                                                                    }`}
                                                                role="option"
                                                                aria-selected={selectedDimension === item}
                                                            >
                                                                {item}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            type="submit"
                                            className="bg-[#C68E17] hover:bg-[#b07d14] text-white p-2 rounded-lg transition-all shadow-[0_4px_15px_rgba(198,142,23,0.3)] group"
                                            disabled={isThinking}
                                        >
                                            {isThinking ? (
                                                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <ArrowUp className="w-5 h-5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Logo Modal */}
                <div
                    className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-300 ${isLogoModalOpen
                        ? "pointer-events-auto opacity-100 backdrop-blur-md"
                        : "pointer-events-none opacity-0"
                        } bg-black/80`}
                    onClick={() => setIsLogoModalOpen(false)}
                >
                    <div
                        className={`w-full max-w-sm transform rounded-2xl bg-[#0f0f0f] border border-[#2a2a2a] p-12 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 ${isLogoModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="aspect-square w-full max-w-[200px] mx-auto flex items-center justify-center relative group">
                            {brandData?.logo ? (
                                brandData.logo.startsWith('<svg') ? (
                                    <div
                                        className="w-full h-full flex items-center justify-center [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:h-auto transition-transform duration-500"
                                        dangerouslySetInnerHTML={{ __html: brandData.logo }}
                                    />
                                ) : (
                                    <img
                                        src={brandData.logo}
                                        alt="Brand Logo Large"
                                        className="max-w-full max-h-full object-contain transition-transform duration-500"
                                    />
                                )
                            ) : null}
                        </div>
                    </div>
                </div>

                {/* New Workspace / Extracting View Overlay */}
                {isExtracting && (
                    <div className="fixed inset-0 z-50 bg-black">
                        <ExtractingAssets
                            extractionUrl={extractionUrl}
                            onDataReady={handleDataReady}
                            onComplete={handleExtractionComplete}
                        />
                    </div>
                )}
            </div>

            <AccountSettingsModal
                id={accountModalId}
                open={isAccountOpen}
                onClose={() => setIsAccountOpen(false)}
                userName={userName}
                userEmail={userEmail}
            />

            <CreateNewModal
                id={createNewModalId}
                open={isCreateNewOpen}
                onClose={() => setIsCreateNewOpen(false)}
                onConfirm={(url) => {
                    setExtractionUrl(url);
                    setIsExtracting(true);
                    setIsCreateNewOpen(false);
                }}
            />

            <CuratedModal
                open={isCuratedOpen}
                onClose={() => setIsCuratedOpen(false)}
                onSelectAesthetic={(aesthetic) => handleChoiceClick(aesthetic, 'aesthetic')}
            />

            <DeleteWorkspaceModal
                id={deleteModalId}
                open={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteWorkspace}
            />

            <PricingModal
                id={pricingModalId}
                open={isPricingOpen}
                onClose={() => setIsPricingOpen(false)}
            />

            <ConsultSidePanel
                open={isConsultOpen}
                onClose={() => setIsConsultOpen(false)}
                brandData={brandData}
                workspaceUrl={selectedWorkspace?.url}
            />

            {showWalkthrough && (
                <Walkthrough
                    onClose={() => {
                        setShowWalkthrough(false);
                        localStorage.setItem("ore_walkthrough_seen", "true");
                        // Optionally clear the query param without refreshing
                        router.replace(`/brand/${id}`);
                    }}
                />
            )}
        </div>
    );
}

function DiscordIcon({ className }: { className?: string }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 71 55" className={className}>
            <path
                fill="currentColor"
                d="M60.1 4.7A58.7 58.7 0 0 0 45.5.8c-.4.8-.8 1.8-1.2 2.7a56.5 56.5 0 0 0-17.6 0A25 25 0 0 0 25.5.8 58.5 58.5 0 0 0 11 4.8C1.6 18.4-.2 31.7.6 44.8c5.3 3.9 10.4 6.2 15.5 7.7 1.2-1.7 2.3-3.4 3.2-5.3-1.8-.7-3.6-1.6-5.3-2.7a43 43 0 0 0 3-1.4c10 4.6 20.8 4.6 30.7 0 1 .5 2 1 3 1.4a34 34 0 0 1-5.4 2.7c.9 1.9 2 3.6 3.2 5.3 5-1.5 10.2-3.8 15.5-7.7.9-14.7-2.5-27.8-8.9-40Zm-36.6 32c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Zm23 0c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Z"
            />
        </svg>
    );
}
