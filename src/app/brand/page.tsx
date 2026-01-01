"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Move, Plus, Cog, CreditCard, Mail, LogOut, Trash2, Lightbulb, Star, BarChart3, Hash, FileText, Megaphone, Layout, Package, Shirt, Bell, Quote, BookOpen, ChevronDown, Globe, ArrowUpRight, Maximize, PenTool } from "lucide-react";
import { supabaseClient } from "../../lib/supabaseClient";
import AccountSettingsModal from "../accountsettings";
import CreateNewModal from "../createnewmodal";
import CuratedModal from "../curatedmodal";
import ExtractingAssets from "../extractingassets";
import NewUserCreateNew from "../newusercreatenew";

export default function BrandPage() {
  const [messages, setMessages] = useState<
    Array<{ type: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [authChecking, setAuthChecking] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingStage, setThinkingStage] = useState<"thinking" | "extracting" | "creating" | null>(null);
  const [dimensionOpen, setDimensionOpen] = useState(false);
  const [selectedDimension, setSelectedDimension] = useState("Auto (AI decides)");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);
  const [isIdeasOpen, setIsIdeasOpen] = useState(false);
  const [isMoreIdeasOpen, setIsMoreIdeasOpen] = useState(false);
  const [isCuratedOpen, setIsCuratedOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionUrl, setExtractionUrl] = useState("");
  const [isNewWorkspace, setIsNewWorkspace] = useState(false);

  const [workspaces, setWorkspaces] = useState<Array<{ url: string; title: string; logo?: string }>>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<{ url: string; title: string; logo?: string } | null>(null);
  const [isWorkspaceSelectorOpen, setIsWorkspaceSelectorOpen] = useState(false);
  const [brandData, setBrandData] = useState<any | null>(null);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);

  const [userName, setUserName] = useState<string>("Name");
  const [userEmail, setUserEmail] = useState<string>("example@email.com");
  const [userId, setUserId] = useState<string | null>(null);
  const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
  const accountModalId = useId();
  const createNewModalId = useId();
  const profileRef = useRef<HTMLDivElement | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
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
      }
    };

    void checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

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
    if (!isWorkspaceSelectorOpen) return;
    const handler = (e: MouseEvent) => {
      if (workspaceRef.current && !workspaceRef.current.contains(e.target as Node)) {
        setIsWorkspaceSelectorOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isWorkspaceSelectorOpen]);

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
        } else {
          console.log("Inserting new brand...");
          await supabaseClient
            .from("brands")
            .insert(brandPayload);
        }

        console.log("Brand data successfully persisted.");
        // We don't refresh the sidebar here yet, as per user request to wait for completion
      } catch (err) {
        console.error("Supabase sync error:", err);
      }
    }
  };

  const handleExtractionComplete = async (data: any) => {
    console.log("Extraction process complete. Transitioning view...");

    // Refresh the workspace list from DB to ensure it includes the new entry
    if (userId) await fetchAllWorkspaces(userId);

    const newWorkspace = {
      url: extractionUrl,
      title: data.title || extractionUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""),
      logo: data.logo
    };

    // Immediately populate brandData to show assets in left panel without waiting for fetching
    setBrandData({
      ...data,
      site_title: data.title,
      logo_url: data.logo,
      summary: data.description,
      // Ensure colors and fonts are the correct type
      colors: Array.isArray(data.colors) ? data.colors : [],
      fonts: Array.isArray(data.fonts) ? data.fonts : [],
      tone: Array.isArray(data.tone) ? data.tone : [],
      aesthetic: Array.isArray(data.aesthetic) ? data.aesthetic : []
    });

    setSelectedWorkspace(newWorkspace);
    setIsNewWorkspace(false);
    setIsExtracting(false);

    // The fetchBrandData useEffect will trigger automatically since selectedWorkspace.url changed
    // which is fine as it will sync with the absolute latest DB state.
  };

  const fetchAllWorkspaces = async (uid: string) => {
    if (!uid) return;

    try {
      console.log("Fetching all workspaces from Supabase...");
      const { data, error } = await supabaseClient
        .from("brands")
        .select("site_url, logo_url, tagline, site_title")
        .eq("user_id", uid);

      if (error) {
        console.error("Error fetching workspaces:", error);
      } else if (data) {
        const mappedWorkspaces = data.map(brand => ({
          url: brand.site_url,
          title: brand.site_title || brand.site_url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          logo: brand.logo_url
        }));
        if (mappedWorkspaces.length === 0) {
          setIsNewUserModalOpen(true);
        }
        setWorkspaces(mappedWorkspaces);
      }
    } catch (err) {
      console.error("Unexpected error fetching workspaces:", err);
    }
  };

  const fetchBrandData = async (url: string) => {
    if (!userId || !url) return;

    try {
      console.log(`Fetching brand data for ${url}...`);
      const { data, error } = await supabaseClient
        .from("brands")
        .select("*")
        .eq("user_id", userId)
        .eq("site_url", url)
        .single();

      if (error) {
        console.error("Error fetching brand data:", error);
      } else if (data) {
        setBrandData({
          ...data,
          title: data.site_title,
          logo: data.logo_url,
          description: data.summary,
          // Ensure colors and fonts are arrays even if they come back as strings (though jsonb should be fine)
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

  // Fetch brand data when workspace changes
  useEffect(() => {
    if (selectedWorkspace?.url && userId) {
      fetchBrandData(selectedWorkspace.url);
    }
  }, [selectedWorkspace?.url, userId]);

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
            <div className="flex items-center gap-3">
              <Image
                src="/icon.png"
                alt="Ore logo"
                width={24}
                height={24}
                className="h-6 w-6 rounded-md"
              />
              <span className="font-archivo text-lg font-semibold text-[#fff]">Ore</span>
            </div>
          </div>

          {!isNewWorkspace && (
            <div className="flex-1 flex flex-col overflow-y-auto scroll-hidden px-5 py-8">
              {brandData ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
                  {/* URL */}
                  <div className="space-y-1">
                    <a
                      href={selectedWorkspace?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-archivo text-lg font-medium text-white hover:text-[#C68E17] transition-colors truncate flex items-center gap-1 group/url"
                    >
                      <span>{selectedWorkspace?.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 translate-y-1 translate-x-0 group-hover/url:opacity-100 group-hover/url:translate-y-0 group-hover/url:translate-x-0 transition-all duration-300" />
                    </a>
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
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-[#888] uppercase tracking-[0.2em]">Tagline</span>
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

                      {/* Hover Overlay */}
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
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-[#888] uppercase tracking-[0.2em]">Colors</span>
                    <div className="flex flex-wrap gap-2">
                      {brandData.colors?.slice(0, 5).map((color: string, i: number) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div
                            className="w-10 h-10 rounded-lg border border-[#333] shadow-sm"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                          {/* <span className="text-[8px] font-mono text-[#444] uppercase tracking-tighter">{color}</span> */}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fonts */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Fonts</span>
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
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Tone</span>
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
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.2em]">Aesthetic</span>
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
                    Select a workspace to view brand assets
                  </p>
                </div>
              )}
            </div>
          )}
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
                      <div className="max-h-60 overflow-y-auto custom-scrollbar p-1">
                        {workspaces.map((ws) => (
                          <button
                            key={ws.url}
                            onClick={() => {
                              setSelectedWorkspace(ws);
                              setIsWorkspaceSelectorOpen(false);
                              // Fetch settings for this specific workspace
                              fetchBrandData(ws.url);
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-[#1a1a1a] rounded-sm transition-colors text-left ${selectedWorkspace?.url === ws.url ? "bg-[#1a1a1a]" : ""}`}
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
            </div>
            <div className="flex items-center gap-5" ref={profileRef}>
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
                        className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                      >
                        <Mail className="w-4 h-4 text-[#cfcfcf]" /> Contact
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
        ) : (
          <ExtractingAssets
            extractionUrl={extractionUrl}
            onDataReady={handleDataReady}
            onComplete={handleExtractionComplete}
          />
        )}

        {/* Floating Input Area */}
        {!isNewWorkspace && !isExtracting && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-0 z-50">
            <div className="bg-[#0f0f0f] backdrop-blur-xl border border-[#444] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-3">
              {isIdeasOpen && (
                <div className="mb-3 flex items-start gap-2 border-b border-[#333]/50 pb-2">
                  <div className="flex-1 flex overflow-x-auto gap-2 scroll-hidden">
                    <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] bg-[#1a1a1a] text-xs text-[#ccc] flex items-center gap-2 hover:bg-[#222] transition-colors flex-shrink-0">
                      <BarChart3 className="w-3.5 h-3.5" /> Infographic
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] bg-[#1a1a1a] text-xs text-[#ccc] flex items-center gap-2 hover:bg-[#222] transition-colors flex-shrink-0">
                      <Hash className="w-3.5 h-3.5" /> Social Post
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] bg-[#1a1a1a] text-xs text-[#ccc] flex items-center gap-2 hover:bg-[#222] transition-colors flex-shrink-0">
                      <FileText className="w-3.5 h-3.5" /> Blog Header
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] bg-[#1a1a1a] text-xs text-[#ccc] flex items-center gap-2 hover:bg-[#222] transition-colors flex-shrink-0">
                      <Megaphone className="w-3.5 h-3.5" /> Ad
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] bg-[#1a1a1a] text-xs text-[#ccc] flex items-center gap-2 hover:bg-[#222] transition-colors flex-shrink-0">
                      <Layout className="w-3.5 h-3.5" /> Profile Banner
                    </button>
                  </div>
                  <div className="relative flex-shrink-0">
                    <button
                      onClick={() => setIsMoreIdeasOpen(!isMoreIdeasOpen)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#333] text-xs flex items-center gap-2 transition-colors ${isMoreIdeasOpen ? 'bg-[#222] text-white' : 'bg-[#1a1a1a] text-[#ccc] hover:bg-[#222]'}`}
                    >
                      <Plus className="w-3.5 h-3.5" /> More
                    </button>
                    {isMoreIdeasOpen && (
                      <div className="absolute bottom-full right-0 mb-2 w-48 bg-[#1a1a1a] border border-[#333] rounded-xl flex flex-col p-1 z-50 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">

                        <button className="text-left w-full px-3 py-2 text-xs text-[#ccc] hover:bg-[#2a2a2a] hover:text-white rounded-lg flex items-center gap-2 transition-colors">
                          <Package className="w-3.5 h-3.5" /> Product Shot
                        </button>
                        <button className="text-left w-full px-3 py-2 text-xs text-[#ccc] hover:bg-[#2a2a2a] hover:text-white rounded-lg flex items-center gap-2 transition-colors">
                          <Shirt className="w-3.5 h-3.5" /> Merchandise
                        </button>
                        <button className="text-left w-full px-3 py-2 text-xs text-[#ccc] hover:bg-[#2a2a2a] hover:text-white rounded-lg flex items-center gap-2 transition-colors">
                          <Bell className="w-3.5 h-3.5" /> Announcement
                        </button>
                        <button className="text-left w-full px-3 py-2 text-xs text-[#ccc] hover:bg-[#2a2a2a] hover:text-white rounded-lg flex items-center gap-2 transition-colors">
                          <Quote className="w-3.5 h-3.5" /> Quote Card
                        </button>
                        <button className="text-left w-full px-3 py-2 text-xs text-[#ccc] hover:bg-[#2a2a2a] hover:text-white rounded-lg flex items-center gap-2 transition-colors">
                          <BookOpen className="w-3.5 h-3.5" /> Editorial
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
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setDimensionOpen((prev) => !prev)}
                        className="font-archivo text-xs text-[#aaa] px-3 py-2 hover:bg-[#1a1a1a] rounded-lg transition-colors flex items-center gap-1.5"
                        aria-haspopup="listbox"
                        aria-expanded={dimensionOpen}
                      >
                        <Move className="w-3.5 h-3.5" />
                        <span>{selectedDimension}</span>
                        <svg
                          viewBox="0 0 24 24"
                          className={`w-3 h-3 transition-transform ${dimensionOpen ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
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
                      className="w-9 h-9 bg-[#C68E17] hover:bg-[#b07d14] rounded-lg flex items-center justify-center transition-all flex-shrink-0 shadow-lg hover:shadow-[#C68E17]/20"
                      aria-label="Send message"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Footer */}
        {!isExtracting && (
          <div className="flex items-center justify-end gap-4 p-3 border-t border-[#aeaeae]/20">
            <Link
              href="#"
              className="font-archivo text-xs text-[#888] hover:text-[#C68E17] flex items-center gap-1 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
              </svg>
              Help Center
            </Link>
            <Link
              href="#"
              className="font-archivo text-xs text-[#888] hover:text-[#C68E17] flex items-center gap-1 transition-colors"
            >
              <svg viewBox="0 0 71 55" className="w-4 h-4" fill="currentColor">
                <path d="M60.1 4.7A58.7 58.7 0 0 0 45.5.8c-.4.8-.8 1.8-1.2 2.7a56.5 56.5 0 0 0-17.6 0A25 25 0 0 0 25.5.8 58.5 58.5 0 0 0 11 4.8C1.6 18.4-.2 31.7.6 44.8c5.3 3.9 10.4 6.2 15.5 7.7 1.2-1.7 2.3-3.4 3.2-5.3-1.8-.7-3.6-1.6-5.3-2.7a43 43 0 0 0 3-1.4c10 4.6 20.8 4.6 30.7 0 1 .5 2 1 3 1.4a34 34 0 0 1-5.4 2.7c.9 1.9 2 3.6 3.2 5.3 5-1.5 10.2-3.8 15.5-7.7.9-14.7-2.5-27.8-8.9-40Zm-36.6 32c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Zm23 0c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Z" />
              </svg>
              Join our Community
            </Link>
          </div>
        )}
      </div>
      <AccountSettingsModal
        id={accountModalId}
        open={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        name={userName}
        email={userEmail}
      />
      <CreateNewModal
        id={createNewModalId}
        open={isCreateNewOpen}
        onClose={() => setIsCreateNewOpen(false)}
        onConfirm={(url) => {
          if (url) {
            setExtractionUrl(url);
            setIsExtracting(true);
          } else {
            setIsNewWorkspace(true);
            setMessages([]);
            setInput("");
            setIsThinking(false);
            setThinkingStage(null);
          }
        }}
      />
      <CuratedModal
        open={isCuratedOpen}
        onClose={() => setIsCuratedOpen(false)}
      />
      {/* Logo Modal */}
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all duration-300 ${isLogoModalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsLogoModalOpen(false)}
      >
        <div
          className={`w-full max-w-sm bg-[#111] p-8 rounded-2xl border border-[#222] shadow-2xl transition-all duration-300 transform ${isLogoModalOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
          onClick={(e) => e.stopPropagation()}
        >
          {brandData?.logo && (
            <div className="flex items-center justify-center min-h-[200px]">
              {brandData.logo.startsWith('<svg') ? (
                <div
                  className="w-full h-full flex items-center justify-center child-svg-contain max-h-[300px]"
                  dangerouslySetInnerHTML={{ __html: brandData.logo }}
                />
              ) : (
                <img
                  src={brandData.logo}
                  alt="Brand Logo Large"
                  className="max-w-full max-h-[300px] object-contain"
                />
              )}
            </div>
          )}
        </div>
      </div>
      <NewUserCreateNew
        id="new-user-modal"
        open={isNewUserModalOpen}
        onConfirm={(url) => {
          setExtractionUrl(url);
          setIsExtracting(true);
          setIsNewUserModalOpen(false);
          setIsNewWorkspace(false);
          // Optional: clear the URL param
          router.replace("/brand");
        }}
      />
    </div>
  );
}

