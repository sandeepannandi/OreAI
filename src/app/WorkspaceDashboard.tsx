"use client";

import React from "react";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { VideoPreview } from '@/components/video-preview';
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { 
    Check,
    Pencil,
    Move, Plus, Cog, CreditCard, Mail, LogOut, Trash2, 
    Lightbulb, BarChart3, Hash, FileText, Megaphone, 
    Layout, Package, Bell, ChevronDown, 
    Globe, ArrowUpRight, Maximize, PenTool, ArrowUp, 
    Monitor, X, Coins, MessageCircle,
    Loader2, Folders, Video, Clock, 
    RefreshCw, 
    Star, Shirt, Quote, Download,
    Expand,
    SquarePen,
    LayoutTemplate,
    ImageUpscale,
    UsersRound,
    ChevronRight,
    Kanban,
    Wand2,
    Copy, MessageSquareQuote,
    Home, PanelLeft, ArrowLeft,
    Image as LucideImage,
    MessageSquare, HelpCircle, Code,
    Zap, Palette, ChevronsUpDown,
    ListStart,
    Upload,
    SwatchBook,
    Hand
} from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";
import AccountSettingsModal from "./accountsettings";
import MoveToTeamModal from "./movetoteammodal";
import MoveToPersonalModal from "./movetopersonalmodal";
import ManageTeamModal from "./manageteammodal";
import CreateNewModal from "./createnewmodal";
import CuratedModal from "./curatedmodal";
import ExtractingAssets from "./extractingassets";
import NewUserCreateNew from "./newusercreatenew";
import DeleteWorkspaceModal from "./deleteworkspacemodal";
import PricingModal from "./pricingmodal";
import { motion, AnimatePresence } from "framer-motion";
import ConsultSidePanel from "./consultsidepanel";
import Walkthrough from "./walkthrough";
import Library from "./library";
import DeleteVideoModal from "./deletevideomodal";
import { GridLoadingArea } from "@/components/GridLoadingArea";
import UsageModal from "./usagemodal";
import FeedbackModal from "./feedbackmodal";
import AdLibraryModal from "./adlibrarymodal";
import SkillsModal, { PREDEFINED_SKILLS, IMAGE_SKILLS, type Skill } from "./SkillsModal";
import ResizeModal from "./resizemodal";
import InviteTeamModal from "./inviteteammodal";
import BillingModal from "./billingmodal";
import TeamSettingsModal from "./teamsettingsmodal";
import { TeamEmptyState } from "@/components/TeamEmptyState";
import CreateTeamBrandModal from "./createteambrandmodal";
import ImportBrandToTeamModal from "./importbrandtoteammodal";
import adLibraryRawData from "@/data/ad-library.json";

const PLAN_LEVELS: Record<string, number> = {
    'free': 0,
    'starter': 1,
    'plus': 2,
    'scale': 3
};

type CategoryInfo = {
    label: string;
    prompt: string;
    images: string[];
};

type AdLibraryData = {
    mainCategories: string[];
    moreCategories: string[];
    categoriesData: Record<string, CategoryInfo>;
};

type MixedImage = {
    name: string;
    category: string;
};

const getPlanLevel = (planId: string) => {
    const id = (planId || 'free').toLowerCase();
    if (id.startsWith('scale')) return 3;
    if (id.startsWith('plus')) return 2;
    if (id.startsWith('starter')) return 1;
    return 0;
};

const getAdLibraryPrompt = (categoryLabel: string, categoryKey?: string, brandName?: string) => {
    let base = "";
    if (categoryKey && adLibraryRawData.categoriesData[categoryKey as keyof typeof adLibraryRawData.categoriesData]) {
        base = (adLibraryRawData.categoriesData as any)[categoryKey].prompt;
    } else {
        const found = Object.values(adLibraryRawData.categoriesData).find(c => c.label === categoryLabel);
        base = found ? found.prompt : `A premium ${categoryLabel} advertisement featuring clean UI elements and bold typography.`;
    }

    const name = brandName || "my brand";
    return `${base} but using the brand details and aesthetic of ${name}.`;
};

const aesthetics = [
    {
        title: "Streetwear",
        images: ["/uploads/1.webp", "/uploads/1.webp", "/uploads/1.webp"],
    },
    {
        title: "Editorial",
        images: ["/uploads/21.webp", "/uploads/21.webp", "/uploads/21.webp"],
    },
    {
        title: "Brand Identity",
        images: ["/uploads/31.webp", "/uploads/31.webp", "/uploads/31.webp"],
    },
    {
        title: "3D logo",
        images: ["/uploads/41.webp", "/uploads/41.webp", "/uploads/41.webp"],
    },
    {
        title: "Wax Stamp",
        images: ["/uploads/51.webp", "/uploads/51.webp", "/uploads/51.webp"],
    },
    {
        title: "Product Shot",
        images: ["/uploads/61.webp", "/uploads/61.webp", "/uploads/61.webp"],
    },
    {
        title: "Billboard",
        images: ["/uploads/billboard1.webp", "/uploads/billboard1.webp", "/uploads/billboard1.webp"],
    },
    {
        title: "Storefront",
        images: ["/uploads/storefront.webp", "/uploads/storefront.webp", "/uploads/storefront.webp"],
    },
    {
        title: "Sneakers",
        images: ["/uploads/sneakers.webp", "/uploads/sneakers.webp", "/uploads/sneakers.webp"],
    },
    {
        title: "Neon lights",
        images: ["/uploads/neon.webp", "/uploads/neon.webp", "/uploads/neon.webp"],
    },
    {
        title: "Liquid chrome",
        images: ["/uploads/chrome.webp", "/uploads/chrome.webp", "/uploads/chrome.webp"],
    },
    {
        title: "Double exposure",
        images: ["/uploads/double.webp", "/uploads/double.webp", "/uploads/double.webp"],
    },
    {
        title: "Motion blur",
        images: ["/uploads/motion.webp", "/uploads/motion.webp", "/uploads/motion.webp"],
    },
    {
        title: "Infrared",
        images: ["/uploads/infrared.webp", "/uploads/infrared.webp", "/uploads/infrared.webp"],
    },
    {
        title: "Pixel art",
        images: ["/uploads/pixel.webp", "/uploads/pixel.webp", "/uploads/pixel.webp"],
    },
    {
        title: "Psychedelic",
        images: ["/uploads/psychedelic.webp", "/uploads/psychedelic.webp", "/uploads/psychedelic.webp"],
    },
    {
        title: "Ukiyo-e",
        images: ["/uploads/ukiyo.webp", "/uploads/ukiyo.webp", "/uploads/ukiyo.webp"],
    },
    {
        title: "Vaporwave",
        images: ["/uploads/vaporwave.webp", "/uploads/vaporwave.webp", "/uploads/vaporwave.webp"],
    },
    {
        title: "Vintage poster",
        images: ["/uploads/vintage.webp", "/uploads/vintage.webp", "/uploads/vintage.webp"],
    },
    {
        title: "Risograph",
        images: ["/uploads/risograph.webp", "/uploads/risograph.webp", "/uploads/risograph.webp"],
    },
    {
        title: "Vinyl record",
        images: ["/uploads/vinyl.webp", "/uploads/vinyl.webp", "/uploads/vinyl.webp"],
    },
    {
        title: "Screen print",
        images: ["/uploads/print.webp", "/uploads/print.webp", "/uploads/print.webp"],
    },
    {
        title: "Botanical",
        images: ["/uploads/botanical.webp", "/uploads/botanical.webp", "/uploads/botanical.webp"],
    },
    {
        title: "Blueprint",
        images: ["/uploads/blueprint.webp", "/uploads/blueprint.webp", "/uploads/blueprint.webp"],
    },
    {
        title: "Carved stone",
        images: ["/uploads/carved.webp", "/uploads/carved.webp", "/uploads/carved.webp"],
    },
    {
        title: "Enamel pin",
        images: ["/uploads/enamelpin.webp", "/uploads/enamelpin.webp", "/uploads/enamelpin.webp"],
    },
    {
        title: "Sticker sheet",
        images: ["/uploads/sticker.webp", "/uploads/sticker.webp", "/uploads/sticker.webp"],
    },
    {
        title: "Embroided patch",
        images: ["/uploads/embroidery.webp", "/uploads/embroidery.webp", "/uploads/embroidery.webp"],
    },
    {
        title: "Terrazzo",
        images: ["/uploads/terrazzo.webp", "/uploads/terrazzo.webp", "/uploads/terrazzo.webp"],
    },
];

export default function WorkspaceDashboard() {
    const { id, team_id } = useParams();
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
    const [durationOpen, setDurationOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState(300);
    const [selectedImages, setSelectedImages] = useState<string[]>([]);
    const [longHoveredImage, setLongHoveredImage] = useState<string | null>(null);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);

    const [isVideoMode, setIsVideoMode] = useState(false);
    const [selectedSkillId, setSelectedSkillId] = useState("cinematic");
    const [customSkillInstructions, setCustomSkillInstructions] = useState("");
    const [selectedImageSkillId, setSelectedImageSkillId] = useState("");
    const [customImageSkillInstructions, setCustomImageSkillInstructions] = useState("");
    const [skillTab, setSkillTab] = useState<"video" | "image">("video");
    const [isEditingCustomSkill, setIsEditingCustomSkill] = useState(false);
    const [tempCustomSkillText, setTempCustomSkillText] = useState("");
    const [skillsError, setSkillsError] = useState<string | null>(null);
    const [adLibraryActiveCategory, setAdLibraryActiveCategory] = useState("All");
    const [isAdLibraryMoreOpen, setIsAdLibraryMoreOpen] = useState(false);
    const [adLibraryData, setAdLibraryData] = useState<AdLibraryData>(adLibraryRawData as AdLibraryData);
    const [adLibraryMixedImages, setAdLibraryMixedImages] = useState<MixedImage[]>([]);

    useEffect(() => {
        if (adLibraryData && adLibraryMixedImages.length === 0) {
            const mixed = Object.entries(adLibraryData.categoriesData).flatMap(([key, cat]) => 
                cat.images.map(img => ({ name: img, category: key }))
            ).sort(() => 0.5 - Math.random());
            setAdLibraryMixedImages(mixed);
        }
    }, [adLibraryData, adLibraryMixedImages.length]);

    useEffect(() => {
        setSkillTab(isVideoMode ? "video" : "image");
    }, [isVideoMode]);

    const getAdLibraryPrompt = (categoryLabel: string, categoryKey?: string) => {
        if (!adLibraryData) return "";
        
        let base = "";
        if (categoryKey && adLibraryData.categoriesData[categoryKey]) {
            base = adLibraryData.categoriesData[categoryKey].prompt;
        } else {
            const found = Object.values(adLibraryData.categoriesData).find(c => c.label === categoryLabel);
            base = found ? found.prompt : `A premium ${categoryLabel} advertisement featuring clean UI elements and bold typography.`;
        }

        const name = brandData?.site_title || selectedWorkspace?.title || "my brand";
        return `${base} but using the brand details and aesthetic of ${name}.`;
    };

    const [isPricingOpen, setIsPricingOpen] = useState(false);
    const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
    const [isManageTeamOpen, setIsManageTeamOpen] = useState(false);

    // Brand Chat States
    const [brandChatMessages, setBrandChatMessages] = useState<Array<{ role: "user" | "assistant"; content: string; isNew?: boolean }>>([]);
    const [brandChatInput, setBrandChatInput] = useState("");
    const [consultProcessingStep, setConsultProcessingStep] = useState<"idle" | "thinking" | "attributing" | "analyzing">("idle");
    const brandChatMessagesEndRef = useRef<HTMLDivElement>(null);


    const [isExtracting, setIsExtracting] = useState(false);
    const [extractionUrl, setExtractionUrl] = useState("");
    const [isNewWorkspace, setIsNewWorkspace] = useState(false);
    const [credits, setCredits] = useState(2);
    const [activeIdea, setActiveIdea] = useState<string | null>(null);
    const [videoCode, setVideoCode] = useState<string | null>(null);
    const [editingVideo, setEditingVideo] = useState<{ id: string; code: string; prompt: string; dimensions?: string; assets?: string[] } | null>(null);
    const [videos, setVideos] = useState<Array<{ id: string; code: string; prompt: string; duration: number; dimensions?: string; assets?: string[]; created_at?: string }>>([]);
    const [images, setImages] = useState<Array<{ id: string; url: string; prompt: string; dimensions: string; quality: string; reference_assets?: string[]; created_at: string }>>([]);

    const [workspaces, setWorkspaces] = useState<Array<{ id: string; url: string; title: string; logo?: string }>>([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState<{ id: string; url: string; title: string; logo?: string } | null>(null);
    const [isWorkspaceSelectorOpen, setIsWorkspaceSelectorOpen] = useState(false);
    const [moveTeamBrandId, setMoveTeamBrandId] = useState<string | null>(null);
    const [movePersonalBrandId, setMovePersonalBrandId] = useState<string | null>(null);
    const [userTeams, setUserTeams] = useState<Array<{ id: string; name: string }>>([]);
    const [activeTeamId, setActiveTeamId] = useState<string | null>((team_id as string) || null);
    const [teamRole, setTeamRole] = useState<string | null>(null);
    const isAdmin = !activeTeamId || teamRole === 'Admin';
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
    const pricingModalId = useId();
    const [isConsultOpen, setIsConsultOpen] = useState(false);
    const [showWalkthrough, setShowWalkthrough] = useState(false);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const [isCreateTeamBrandOpen, setIsCreateTeamBrandOpen] = useState(false);
    const [isImportBrandOpen, setIsImportBrandOpen] = useState(false);
    const [isDeleteVideoModalOpen, setIsDeleteVideoModalOpen] = useState(false);
    const [videoToDelete, setVideoToDelete] = useState<string | null>(null);
    const [isRenderingVideoId, setIsRenderingVideoId] = useState<string | null>(null);
    const [renderingStep, setRenderingStep] = useState<string>("");
    const [isInviteTeamOpen, setIsInviteTeamOpen] = useState(false);
    const [isTeamSettingsOpen, setIsTeamSettingsOpen] = useState(false);
    const inviteTeamModalId = useId();
    const searchParams = useSearchParams();
    const profileRef = useRef<HTMLDivElement | null>(null);
    const workspaceRef = useRef<HTMLDivElement | null>(null);
    const dimensionRef = useRef<HTMLDivElement | null>(null);
    const resolutionRef = useRef<HTMLDivElement | null>(null);
    const durationRef = useRef<HTMLDivElement | null>(null);
    const libraryRef = useRef<HTMLDivElement | null>(null);
    const downloadDropdownRef = useRef<HTMLDivElement | null>(null);
    const timersRef = useRef<NodeJS.Timeout[]>([]);
    
    // Image Gallery Action States
    const [selectedImageForExpand, setSelectedImageForExpand] = useState<string | null>(null);
    const [editingImage, setEditingImage] = useState<{ id: string; url: string; prompt: string } | null>(null);
    const [activeDownloadDropdown, setActiveDownloadDropdown] = useState<string | null>(null);
    const [regeneratingImages, setRegeneratingImages] = useState<string[]>([]);
    const [isVectorizing, setIsVectorizing] = useState<string[]>([]);
    const [vectorizingStages, setVectorizingStages] = useState<Record<string, string>>({});
    
    const [isUsageOpen, setIsUsageOpen] = useState(false);
    const [activeResizeId, setActiveResizeId] = useState<string | null>(null);
    const resizeDropdownRef = useRef<HTMLDivElement>(null);
    const [recreateImages, setRecreateImages] = useState<string[]>([]);
    const [resizingImages, setResizingImages] = useState<string[]>([]);
    const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
    
    const [maxCredits, setMaxCredits] = useState(2);
    const [maxAssets, setMaxAssets] = useState(2000); // Set high so it doesn't block, credits are the real limit
    const [planName, setPlanName] = useState("Free");
    const [currentPlanId, setCurrentPlanId] = useState("free");
    const [resetDate, setResetDate] = useState<string>("");
    const [isBillingOpen, setIsBillingOpen] = useState(false);
    const billingModalId = useId();
    const [fullSubscription, setFullSubscription] = useState<{ plan_id: string; status: string; current_period_end?: string } | null>(null);
    const [isSwitching, setIsSwitching] = useState(false);
    const [activeSidebarTab, setActiveSidebarTab] = useState("overview");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [loadingWorkspaces, setLoadingWorkspaces] = useState(true);
    
    // Derived state for empty team view
    const isTeamEmpty = !!activeTeamId && !id && workspaces.length === 0 && !authChecking && !isSwitching && !loadingWorkspaces;
    const isPersonalEmpty = !activeTeamId && workspaces.length === 0 && !authChecking && !isSwitching && !loadingWorkspaces;
    
    const router = useRouter();

    const clearTimers = () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
    };

    const getAspectRatioFromDimensions = (dims?: string) => {
        if (!dims) return "1:1";
        const [w, h] = dims.split('x').map(Number);
        if (!w || !h) return "1:1";
        const ratio = w / h;
        if (Math.abs(ratio - 1) < 0.1) return "1:1";
        if (Math.abs(ratio - 1.33) < 0.1) return "4:3";
        if (Math.abs(ratio - 0.75) < 0.1) return "3:4";
        if (Math.abs(ratio - 1.77) < 0.1) return "16:9";
        if (Math.abs(ratio - 0.56) < 0.1) return "9:16";
        if (Math.abs(ratio - 1.5) < 0.1) return "3:2";
        if (Math.abs(ratio - 0.66) < 0.1) return "2:3";
        if (Math.abs(ratio - 0.8) < 0.1) return "4:5";
        if (Math.abs(ratio - 1.25) < 0.1) return "5:4";
        if (Math.abs(ratio - 2.33) < 0.1) return "21:9";
        return "1:1";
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
                fetchAllWorkspaces(profile.id, activeTeamId);
                fetchUserTeams(profile.id);
                fetchCredits(profile.id);
                if (id) {
                    fetchVideos(profile.id, id as string, activeTeamId);
                    fetchImages(profile.id, id as string, activeTeamId);
                    fetchBrandData(id as string, profile.id, activeTeamId);
                }
            }
        };

        void checkSession();

        return () => {
            isMounted = false;
        };
    }, [router, id, activeTeamId]);

    // Handle Workspace Transition Timing: Only dismiss when data is ready
    useEffect(() => {
        if (!isSwitching) return;
        
        // Data is ready if:
        // 1. We are viewing a brand (id present) and have brandData
        // 2. OR we are in a workspace view and have finished loading workspaces and auth
        const isDataReady = id ? !!brandData : (!loadingWorkspaces && !authChecking);
        
        if (isDataReady) {
            const timer = setTimeout(() => {
                setIsSwitching(false);
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [isSwitching, id, brandData, loadingWorkspaces, authChecking]);

    // Walkthrough Trigger
    useEffect(() => {
        if (!brandData) return;

        const isNew = searchParams.get("new") === "true";
        const hasSeenWalkthrough = localStorage.getItem("ore_walkthrough_seen");

        if (isNew && !hasSeenWalkthrough) {
            setShowWalkthrough(true);
        }
    }, [brandData, searchParams]);

    // Driver.js Walkthrough Trigger
    useEffect(() => {
        const isFirstExtraction = searchParams?.get("new") === "true";
        if (!authChecking && workspaces.length === 1 && isFirstExtraction) {
            const hasSeenWorkspaceTour = localStorage.getItem("ore_walkthrough_final_completed");
            if (!hasSeenWorkspaceTour) {
                const workspaceTarget = document.getElementById("workspace-selector");
                if (workspaceTarget) {
                    const driverObj = driver({
                        stagePadding: 4,
                        showProgress: true,
                        progressText: '{{current}} / {{total}}',
                        allowClose: false,
                        popoverClass: "driverjs-theme-dark",
                        nextBtnText: 'Next',
                        prevBtnText: 'Previous',
                        doneBtnText: 'Done',
                        showButtons: ['next', 'previous'],
                        onPopoverRender: (popover: any) => {
                            const popoverEl = popover.wrapper || popover;
                            if (popoverEl && !popoverEl.querySelector('.custom-driver-close')) {
                                const closeBtn = document.createElement('button');
                                closeBtn.className = 'custom-driver-close absolute top-3 right-3 text-[#555] hover:text-white transition-colors flex items-center justify-center p-1 cursor-pointer z-[100]';
                                closeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
                                closeBtn.onclick = (e) => {
                                    e.preventDefault();
                                    driverObj.destroy();
                                };
                                popoverEl.appendChild(closeBtn);
                            }
                        },
                        steps: [
                            {
                                element: '#workspace-selector',
                                popover: { title: 'Manage Your Workspaces', description: 'Manage or delete your brand workspaces.', side: "bottom", align: 'start' }
                            },
                            {
                                element: '#walkthrough-library',
                                popover: { title: 'Brand Library', description: 'Access all your uploaded assets here.', side: "right", align: 'start' }
                            },
                            {
                                element: '#walkthrough-consult',
                                popover: { title: 'Consult with your brand', description: 'Start a consultation chat with Ore AI.', side: "bottom", align: 'start' }
                            },
                            {
                                element: '#walkthrough-add-assets',
                                popover: { title: 'Add Assets', description: 'Upload reference images for generation.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-ideas',
                                popover: { title: 'Ideas', description: 'Get inspiration for your brand assets.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-curated',
                                popover: { title: 'Curated Aesthetics', description: 'Apply ready-to-use premium aesthetic styles.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-ad-library',
                                popover: { title: 'Ad Library', description: 'Browse several advertisements to recreate.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-video-mode',
                                popover: { title: 'Video Mode', description: 'Toggle video mode to generate videos using Remotion.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-quality',
                                popover: { title: 'Quality', description: 'Choose the resolution for your generated visuals.', side: "top", align: 'start' }
                            },
                            {
                                element: '#walkthrough-dimensions',
                                popover: { title: 'Dimensions', description: 'Select the aspect ratio for your assets.', side: "top", align: 'end' }
                            }
                        ],
                        onDestroyStarted: () => {
                            localStorage.setItem("ore_walkthrough_final_completed", "true");
                            driverObj.destroy();
                        }
                    });
                    
                    // Small timeout to let UI render properly
                    setTimeout(() => {
                        driverObj.drive();
                    }, 500);
                }
            }
        }
    }, [authChecking, workspaces, activeTeamId]);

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
        const view = searchParams?.get("view");
        if (view === "brand_details") {
            setActiveSidebarTab("brand");
        } else if (view === "uploads") {
            setActiveSidebarTab("uploads");
        }
    }, [searchParams]);

    const handleBrandChatSend = async () => {
        if (!brandChatInput.trim() || !brandData) return;

        const userMsg = brandChatInput;
        setBrandChatMessages(prev => [...prev, { role: "user", content: userMsg }]);
        setBrandChatInput("");
        setConsultProcessingStep("thinking");

        try {
            const { data: { session } } = await supabaseClient.auth.getSession();
            const token = session?.access_token;

            const apiCall = fetch("/api/consult", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token ? `Bearer ${token}` : ""
                },
                body: JSON.stringify({
                    messages: [...brandChatMessages, { role: "user", content: userMsg }],
                    brand_id: brandData?.id,
                    team_id: activeTeamId || null
                })
            });

            await new Promise(resolve => setTimeout(resolve, 1500));
            setConsultProcessingStep("attributing");

            await new Promise(resolve => setTimeout(resolve, 1500));
            setConsultProcessingStep("analyzing");

            await new Promise(resolve => setTimeout(resolve, 1500));

            const response = await apiCall;
            if (!response.ok) throw new Error("Failed to consult");

            const data = await response.json();
            setConsultProcessingStep("idle");
            setBrandChatMessages(prev => [...prev, {
                role: "assistant",
                content: data.content || "",
                isNew: true
            }]);
        } catch (error) {
            console.error("Brand Chat Error:", error);
            setConsultProcessingStep("idle");
            setBrandChatMessages(prev => [...prev, {
                role: "assistant",
                content: "I'm having a little trouble accessing my memory right now. Please try again.",
                isNew: true
            }]);
        }
    };

    // Load Brand Chat History
    useEffect(() => {
        if (!brandData?.id || activeSidebarTab !== "brand-chat") return;

        const loadHistory = async () => {
            const { data, error } = await supabaseClient
                .from('chat_history')
                .select('role, content')
                .eq('brand_id', brandData.id)
                .order('created_at', { ascending: true })
                .limit(50);

            if (error) {
                console.error("Error loading chat history:", error);
                return;
            }

            setBrandChatMessages(data || []);
        };

        loadHistory();
    }, [brandData?.id, activeSidebarTab]);

    useEffect(() => {
        if (activeSidebarTab === "brand-chat") {
            brandChatMessagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [brandChatMessages, consultProcessingStep, activeSidebarTab]);

    const getStatusText = () => {
        switch (consultProcessingStep) {
            case "thinking": return "Thinking";
            case "attributing": return "Attributing";
            case "analyzing": return "Analyzing";
            default: return "";
        }
    };

    const formatUrl = (url?: string) => {
        if (!url) return "";
        return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    };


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

    useEffect(() => {
        if (!durationOpen) return;
        const handler = (e: MouseEvent) => {
            if (durationRef.current && !durationRef.current.contains(e.target as Node)) {
                setDurationOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [durationOpen]);

    useEffect(() => {
        if (!activeDownloadDropdown) return;
        const handler = (e: MouseEvent) => {
            if (downloadDropdownRef.current && !downloadDropdownRef.current.contains(e.target as Node)) {
                setActiveDownloadDropdown(null);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [activeDownloadDropdown]);



    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const remainingSlots = 3 - selectedImages.length;
        if (remainingSlots <= 0) return;
        
        const filesToProcess = Array.from(files).slice(0, remainingSlots);

        filesToProcess.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setSelectedImages((prev) => {
                    if (prev.length >= 3) return prev;
                    return [...prev, base64String];
                });
            };
            reader.readAsDataURL(file);
        });

        // Reset input so the same file can be uploaded again if cleared
        e.target.value = "";
    };

    const handleSelectImage = (image: string) => {
        setSelectedImages(prev => {
            if (prev.includes(image)) {
                return prev.filter(img => img !== image);
            }
            if (prev.length >= 3) return prev;
            return [...prev, image];
        });
    };

    const handleRegenerateImage = async (img: { id: string; prompt: string; dimensions: string; quality: string; reference_assets?: string[] }) => {
        setRegeneratingImages(prev => [...prev, img.id]);
        try {
            const response = await fetch("/api/images/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    prompt: img.prompt, 
                    brandData,
                    dimensions: img.dimensions,
                    resolution: img.quality === 'high' ? '4K' : '2K',
                    assets: img.reference_assets || [],
                    isRegeneration: true,
                    teamId: activeTeamId || null,
                    skill: {
                        id: selectedImageSkillId,
                        customInstructions: customImageSkillInstructions
                    }
                }),
            });

            if (!response.ok) throw new Error("Failed to regenerate");

            const data = await response.json();
            
            setImages(prev => prev.map(i => i.id === img.id ? {
                ...i,
                url: data.public_url,
                reference_assets: data.reference_assets || img.reference_assets,
                created_at: new Date().toISOString()
            } : i));
        } catch (err) {
            console.error("Regeneration error:", err);
            setRegeneratingImages(prev => prev.filter(id => id !== img.id));
        }
    };

    const handleDownloadImage = async (imgUrl: string, format: 'png' | 'jpg' | 'svg', id: string) => {
        try {
            if (format === 'svg') {
                setIsVectorizing(prev => [...prev, id]);
                setVectorizingStages(prev => ({ ...prev, [id]: 'Vectorizing...' }));
                
                // Change stage after 10 seconds
                const stageTimer = setTimeout(() => {
                    setVectorizingStages(prev => ({ ...prev, [id]: 'Downloading...' }));
                }, 10000);

                const response = await fetch("/api/vectorize", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ imageUrl: imgUrl }),
                });

                clearTimeout(stageTimer);
                if (!response.ok) throw new Error("Vectorization failed");

                const svgText = await response.text();
                const blob = new Blob([svgText], { type: 'image/svg+xml' });
                const url = URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.href = url;
                link.download = `ore-ai-${id}.svg`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                setIsVectorizing(prev => prev.filter(vid => vid !== id));
                setActiveDownloadDropdown(null);
                return;
            }

            const response = await fetch(imgUrl);
            const blob = await response.blob();
            const bitmap = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            ctx.drawImage(bitmap, 0, 0);
            
            const finalFormat = format === 'png' ? 'image/png' : 'image/jpeg';
            const dataUrl = canvas.toDataURL(finalFormat, 1.0);
            
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `ore-ai-${id}.${format}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setActiveDownloadDropdown(null);
        } catch (err) {
            console.error("Download error:", err);
            setIsVectorizing(prev => prev.filter(vid => vid !== id));
        }
    };

    const handleGenerativeResize = async (img: any, ratio: string) => {
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        if (!cloudName) {
            console.error("Cloudinary Cloud Name is not configured");
            alert("Cloudinary Cloud Name is not configured in .env");
            return;
        }

        setResizingImages(prev => [...prev, img.id]);
        // setActiveResizeId(null);

        try {
            // Cloudinary Fetch URL Pattern:
            // https://res.cloudinary.com/[CLOUD_NAME]/image/fetch/ar_[ratio],c_pad,b_gen_fill/[ORIGINAL_URL]
            // Note: We encode the URL to ensure special characters don't break the Cloudinary path
            const cloudinaryUrl = `https://res.cloudinary.com/${cloudName}/image/fetch/ar_${ratio},c_pad,b_gen_fill/${encodeURIComponent(img.url)}`;

            const { error } = await supabaseClient
                .from("brand_images")
                .update({ public_url: cloudinaryUrl, dimensions: ratio })
                .eq("id", img.id);

            if (error) throw error;

            setImages(prev => prev.map(i => 
                i.id === img.id ? { ...i, url: cloudinaryUrl, dimensions: ratio } : i
            ));

        } catch (err) {
            console.error("Generative resize failed:", err);
            alert("Generative resize failed. Please try again.");
            setResizingImages(prev => prev.filter(id => id !== img.id));
        }
    };

    const handleImageLoad = (id: string) => {
        setResizingImages(prev => prev.filter(mid => mid !== id));
        setRegeneratingImages(prev => prev.filter(mid => mid !== id));
    };

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { type: "user" as const, content: input };
        setMessages((prev) => [...prev, userMessage]);
        const userPrompt = input;
        setInput("");
        clearTimers();

        setIsThinking(true);
        setThinkingStage("thinking");

        if (isVideoMode) {
            setVideoCode(""); // Reset previous code
            try {
                const response = await fetch("/api/video/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ 
                        prompt: userPrompt, 
                        brandData,
                        selectedImages,
                        referenceCode: editingVideo?.code,
                        referencePrompt: editingVideo?.prompt,
                        duration: selectedDuration,
                        dimensions: selectedDimension,
                        teamId: activeTeamId || null,
                        skill: {
                            id: selectedSkillId,
                            customInstructions: customSkillInstructions
                        }
                    }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || "Failed to generate video");
                }

                const reader = response.body?.getReader();
                const decoder = new TextDecoder();
                let accumulatedCode = "";

                if (reader) {
                    setThinkingStage("creating");
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;

                        const chunk = decoder.decode(value);
                        const lines = chunk.split("\n");

                        for (const line of lines) {
                            if (line.startsWith("data: ")) {
                                const dataStr = line.slice(6);
                                if (dataStr === "[DONE]") {
                                    setIsThinking(false);
                                    setThinkingStage(null);
                                    
                                    // Obliterate any <think> tags from the final code
                                    const finalCode = accumulatedCode.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
                                    const currentEditingId = editingVideo?.id;
                                    const finalDuration = selectedDuration;

                                    let savedId = currentEditingId || Math.random().toString(36).substr(2, 9);

                                    // Auto-save generation
                                    const { data: authData } = await supabaseClient.auth.getSession();
                                    const currentUid = authData.session?.user?.id;
                                    
                                    if (currentUid) {
                                        const currentBrandId = id as string;
                                        if (currentEditingId && currentEditingId.length > 20) {
                                            // It's a proper UUID, update existing DB record
                                            await supabaseClient.from('brand_videos').update({
                                                component_code: finalCode,
                                                prompt_used: userPrompt,
                                                duration: finalDuration,
                                                image_assets: selectedImages,
                                                brand_id: currentBrandId,
                                                dimensions: selectedDimension
                                            }).eq('id', currentEditingId);
                                        } else {
                                            // Insert new
                                            const { data: newVid } = await supabaseClient.from('brand_videos').insert({
                                                user_id: currentUid,
                                                brand_id: currentBrandId,
                                                team_id: activeTeamId || null,
                                                prompt_used: userPrompt,
                                                component_code: finalCode,
                                                duration: finalDuration,
                                                image_assets: selectedImages,
                                                dimensions: selectedDimension
                                            }).select('id').single();
                                            if (newVid) savedId = newVid.id;
                                        }
                                    }

                                    // Update history
                                    setVideos(prev => {
                                        if (currentEditingId) {
                                            // Refinement: Update in-place
                                            return prev.map(vid => 
                                                vid.id === currentEditingId 
                                                    ? { ...vid, code: finalCode, prompt: userPrompt, duration: finalDuration, dimensions: selectedDimension, assets: selectedImages }
                                                    : vid
                                            );
                                        } else {
                                            // New Generation: Add to top
                                            return [{
                                                id: savedId,
                                                code: finalCode,
                                                prompt: userPrompt,
                                                duration: finalDuration,
                                                dimensions: selectedDimension,
                                                assets: selectedImages
                                            }, ...prev];
                                        }
                                    });

                                    setVideoCode(null); // Clear streaming state
                                    setEditingVideo(null); // Clear editing state

                                    setMessages((prev) => [
                                        ...prev,
                                        {
                                            type: "assistant",
                                            content: currentEditingId 
                                                ? "I've updated your video with the requested changes!" 
                                                : "Your video preview is ready! I went ahead and saved it to your gallery.",
                                        },
                                    ]);

                                    // Refresh credits after video generation
                                    if (userId) fetchCredits(userId);
                                    break;
                                }
                                try {
                                    const { content } = JSON.parse(dataStr);
                                    accumulatedCode += content;
                                    setVideoCode(accumulatedCode);
                                } catch (e) {
                                    // Ignore parse errors for partial chunks
                                }
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Video generation error:", err);
                setIsThinking(false);
                setThinkingStage(null);
                setMessages(prev => [...prev, { type: "assistant", content: "Failed to generate video code. Please try again." }]);
            }
            return;
        }

        // Image Generation
        setIsGenerating(true);
        setIsThinking(true);
        setThinkingStage("thinking");
        try {
            const response = await fetch("/api/images/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    prompt: userPrompt, 
                    brandData,
                    dimensions: selectedDimension,
                    resolution: selectedResolution,
                    assets: selectedImages,
                    teamId: activeTeamId || null,
                    skill: {
                        id: selectedImageSkillId,
                        customInstructions: customImageSkillInstructions
                    }
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to generate image");
            }

            const data = await response.json();
            setIsThinking(false);
            setThinkingStage(null);

            const newImg = {
                id: data.id || Math.random().toString(36).substr(2, 9),
                url: data.public_url,
                prompt: userPrompt,
                dimensions: selectedDimension,
                quality: selectedResolution.toLowerCase() === '4k' ? 'high' : 'medium',
                reference_assets: selectedImages,
                created_at: new Date().toISOString()
            };
            
            setImages(prev => [newImg, ...prev]);
            
            // Re-fetch real credits from DB after generation
            if (userId) fetchCredits(userId);
            
            // Clear refinement states after success
            setEditingImage(null);
            setSelectedImages([]);
            setInput("");
        } catch (err: any) {
            console.error("Image generation error:", err);
            setIsThinking(false);
            setThinkingStage(null);
            setMessages(prev => [...prev, { type: "assistant", content: `Failed to generate image: ${err.message}` }]);
        } finally {
            setIsGenerating(false);
        }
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

                const brandPayload: any = {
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

                // Assign to team if in team context
                if (activeTeamId) {
                    brandPayload.team_id = activeTeamId;
                }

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
            void fetchAllWorkspaces(userId, activeTeamId);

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
                router.push(activeTeamId ? `/team/${activeTeamId}/brand/${brand.id}` : `/brand/${brand.id}`);
            }
        }

        setIsNewWorkspace(false);
        setIsExtracting(false);
    };

    const fetchVideos = async (uid: string, brandId?: string, teamId?: string | null) => {
        if (!uid) return;
        try {
            console.log("Fetching brand videos from Supabase...");
            let query = supabaseClient
                .from("brand_videos")
                .select("*");
            
            // Scope to brand, personal or team
            if (brandId) {
                query = query.eq("brand_id", brandId);
            } else if (teamId) {
                query = query.eq("team_id", teamId);
            } else {
                query = query.eq("user_id", uid);
            }

            const { data, error } = await query.order('created_at', { ascending: false });

            if (error) {
                console.error("Error fetching videos:", error);
            } else if (data) {
                setVideos(data.map(v => ({
                    id: v.id,
                    code: v.component_code,
                    prompt: v.prompt_used || '',
                    duration: v.duration || 300,
                    dimensions: v.dimensions || 'Widescreen (16:9)',
                    assets: v.image_assets || [],
                    created_at: v.created_at
                })));
            }
        } catch (err) {
            console.error("Unexpected error fetching videos:", err);
        }
    };

    const fetchImages = async (uid: string, brandId?: string, teamId?: string | null) => {
        if (!uid) return;
        try {
            console.log("Fetching brand images from Supabase...");
            let query = supabaseClient
                .from("brand_images")
                .select("*");
            
            // Scope to brand, personal or team
            if (brandId) {
                query = query.eq("brand_id", brandId);
            } else if (teamId) {
                query = query.eq("team_id", teamId);
            } else {
                query = query.eq("user_id", uid);
            }

            const { data, error } = await query.order('created_at', { ascending: false });

            if (error) {
                console.error("Error fetching images:", error);
            } else if (data) {
                setImages(data.map(img => ({
                    id: img.id,
                    url: img.public_url,
                    prompt: img.prompt,
                    dimensions: img.dimensions,
                    quality: img.quality || 'medium',
                    reference_assets: img.reference_assets || [],
                    created_at: img.created_at
                })));
            }
        } catch (err) {
            console.error("Unexpected error fetching images:", err);
        }
    };

    const fetchAllWorkspaces = async (uid: string, teamId: string | null = null) => {
        if (!uid) return;
        setLoadingWorkspaces(true);

        try {
            let query = supabaseClient
                .from("brands")
                .select("id, site_url, logo_url, tagline, site_title");

            if (teamId) {
                query = query.eq("team_id", teamId);
            } else {
                query = query.eq("user_id", uid).is("team_id", null);
            }

            const { data, error } = await query;

            if (error) {
                console.error("Error fetching workspaces:", error.message, error.details, error.hint, error);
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
        } finally {
            setLoadingWorkspaces(false);
        }
    };

    const fetchUserTeams = async (uid?: string) => {
        try {
            const currentUid = uid || userId;
            if (!currentUid) return;

            console.log("Fetching user teams...");
            const { data, error } = await supabaseClient
                .from('team_members')
                .select('teams(id, name)')
                .eq('user_id', currentUid);

            if (data && !error) {
                // Map nested Supabase response to flat team objects
                const teams = data
                    .map((item: any) => item.teams)
                    .filter((team): team is { id: string; name: string } => team !== null);
                setUserTeams(teams);
            }

            // Fetch role for the active team
            if (activeTeamId) {
                const { data: memberData } = await supabaseClient
                    .from('team_members')
                    .select('role')
                    .eq('team_id', activeTeamId)
                    .eq('user_id', currentUid)
                    .maybeSingle();
                setTeamRole(memberData?.role || null);
            } else {
                setTeamRole(null);
            }
        } catch (err) {
            console.error("Error fetching teams:", err);
        }
    };

    const fetchCredits = async (uid: string) => {
        if (!uid) return;
        try {
            console.log("Fetching credit balance and plan details from Supabase...");
        
        // 1. Fetch balance
        let query = supabaseClient.from("credit_balances").select("balance, period_end, total_credits");
        if (activeTeamId) {
            query = query.eq("team_id", activeTeamId);
        } else {
            query = query.eq("user_id", uid);
        }
        
        const { data: balanceData, error: balanceError } = await query.single();

        if (balanceError) {
            if (balanceError.code !== 'PGRST116') {
                console.error("Error fetching balance:", balanceError);
            }
            setCredits(2); 
            setMaxCredits(2);
            setMaxAssets(1000); // Historical count, high limit
            
            const nextMonth = new Date();
            nextMonth.setMonth(nextMonth.getMonth() + 1);
            nextMonth.setDate(1);
            setResetDate(nextMonth.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            }));
        } else if (balanceData) {
            setCredits(balanceData.balance);
            if (activeTeamId && balanceData.total_credits) {
                setMaxCredits(balanceData.total_credits);
                setMaxAssets(balanceData.total_credits);
            }
            if (balanceData.period_end) {
                    setResetDate(new Date(balanceData.period_end).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    }));
                } else {
                    const nextMonth = new Date();
                    nextMonth.setMonth(nextMonth.getMonth() + 1);
                    nextMonth.setDate(1);
                    setResetDate(nextMonth.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    }));
                }
            }

            // 2. Fetch User's plan column as a fallback/source of truth for limits
            const { data: userData } = await supabaseClient
                .from("users")
                .select("plan")
                .eq("id", uid)
                .maybeSingle();

            // 3. Fetch subscription details
            const { data: subData, error: subError } = await supabaseClient
                .from("subscriptions")
                .select(`
                    plan_id,
                    status,
                    current_period_end,
                    pricing_plans (
                        id,
                        name,
                        credits_monthly
                    )
                `)
                .eq("user_id", uid)
                .in("status", ["active", "cancelling", "canceled"])
                .order('created_at', { ascending: false })
                .limit(1)
                .maybeSingle();

            if (subError) {
                console.error("Error fetching subscription:", subError);
            }

            // Determine current plan ID from both sources
            // Priority: subData.plan_id > userData.plan > 'free'
            const effectivePlanId = subData?.plan_id || userData?.plan || "free";

            // If we found subscription data, use it. 
            // If it's missing but we have a user plan, fetch the limits for that plan.
            if (subData && subData.pricing_plans) {
                const plans = subData.pricing_plans as any;
                
                const isExpired = (subData.status === 'cancelling' || subData.status === 'canceled') && 
                                 subData.current_period_end && 
                                 new Date(subData.current_period_end) < new Date();

                if (isExpired) {
                    setPlanName("Free");
                    setCurrentPlanId("free");
                    setMaxCredits(2);
                    setMaxAssets(2);
                    setFullSubscription(null);
                } else {
                    setPlanName(plans.name || "Starter");
                    setCurrentPlanId(subData.plan_id || "starter");
                    setMaxCredits(plans.credits_monthly || 2);
                    setMaxAssets(1000); 
                    setFullSubscription({
                        plan_id: subData.plan_id,
                        status: subData.status,
                        current_period_end: subData.current_period_end || undefined
                    });
                }
            } else if (userData?.plan && userData.plan !== 'free') {
                // Fallback: Fetch plan limits from pricing_plans if subscription record is missing
                const { data: fallbackPlan } = await supabaseClient
                    .from("pricing_plans")
                    .select("name, credits_monthly")
                    .eq("id", userData.plan)
                    .single();

                if (fallbackPlan) {
                    setPlanName(fallbackPlan.name);
                    setCurrentPlanId(userData.plan);
                    setMaxCredits(fallbackPlan.credits_monthly);
                    setMaxAssets(fallbackPlan.credits_monthly);
                    setFullSubscription(null); // No subscription record found yet
                } else {
                    setPlanName("Free");
                    setCurrentPlanId("free");
                    setMaxCredits(2);
                    setMaxAssets(2);
                }
            } else {
                setPlanName("Free");
                setCurrentPlanId("free");
                setMaxCredits(2);
                setMaxAssets(2);
                setFullSubscription(null);
            }

        } catch (err) {
            console.error("Unexpected error fetching usage data:", err);
        }
    };

    const fetchBrandData = async (brandId: string, uid: string, teamId: string | null = null) => {
        if (!uid || !brandId) return;

        try {
            console.log(`Fetching brand data for ID ${brandId} (Team: ${teamId || 'Personal'})...`);
            let query = supabaseClient
                .from("brands")
                .select("*")
                .eq("id", brandId);

            if (teamId) {
                query = query.eq("team_id", teamId);
            } else {
                query = query.eq("user_id", uid).is("team_id", null);
            }

            const { data, error } = await query.single();

            if (error) {
                console.error("Error fetching brand data:", error);
                // Brand not found in this context (e.g. moved to team) — redirect to workspace list
                const prefix = teamId ? `/team/${teamId}` : '';
                window.location.href = `${prefix}/brand`;
                return;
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

    const handleSignOut = async () => {
        await supabaseClient.auth.signOut();
        window.location.href = "/";
    };

    const handleBackToPersonal = () => {
        setIsSwitching(true);
        setActiveTeamId(null);
        setWorkspaces([]);
        setBrandData(null);
        if (userId) fetchAllWorkspaces(userId, null);
        router.push('/brand');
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
                const prefix = activeTeamId ? `/team/${activeTeamId}` : ``;
                if (remaining.length > 0) {
                    router.push(`${prefix}/brand/${remaining[0].id}`);
                } else {
                    router.push(activeTeamId ? `/team/${activeTeamId}` : `/brand`);
                }
            }
        } catch (err) {
            console.error("Unexpected error in handleDeleteWorkspace:", err);
        }
    };

    const handleChoiceClick = async (topic: string, type: 'idea' | 'aesthetic' | 'refine' = 'idea') => {
        if (!brandData) return;
 
        if (type === 'aesthetic') {
            const aestheticPrompts: Record<string, string> = {
                "Streetwear": "A high-fashion urban streetwear lookbook shot featuring three models in a gritty downtown alley during overcast daylight. The models wear the brand's latest collection, showcasing oversized hoodies and utility jackets with high-contrast brand accents and the brand logo prominently displayed. The aesthetic is raw and gritty. Colors follow the brand's palette of deep charcoal, neon orange, and slate grey. High-contrast editorial style, 35mm film grain, cinematic composition, 8K, photorealistic textures of fabric and concrete.",
                "Editorial": "A cinematic, high-concept fashion editorial shot in a minimalist concrete studio at dusk. The composition is highly symbolic and atmospheric, utilizing dramatic chiaroscuro lighting. The subject features the brand's hallmark aesthetic through sophisticated architectural silhouettes. The color story is dominated by the brand's signature emerald and gold, creating a powerful visual identity. Cinematic wide-angle, extremely detailed textile textures, 8K resolution, editorial magazine cover quality, deep shadows and evocative highlights.",
                "Brand Identity": "A professional, minimalist studio flat-lay of brand identity collateral. The arrangement includes premium business cards and stationery meticulously placed on a matte stone surface. The designs feature the brand's signature serif typography and the minimalist wordmark logo. The color palette is strictly monochromatic black and white. Lighting is soft, clean, and architectural with subtle natural shadows, emphasizing material quality like embossed foil finishes. Ultra-high resolution, 8K, photorealistic, sharp focus, clean and balanced composition.",
                "3D logo": "A majestic, large-scale 3D visualization of the brand icon suspended in the center of a serene mountain range. The logo is rendered with high-end materials like brushed titanium that catch the setting sun. The environment is awe-inspiring and cinematic with a sense of scale and depth. 8K, photorealistic rendering, Ray-traced reflections, sharp details, expansive landscape background.",
                "Wax Stamp": "A tactile, photorealistic wax seal captured in a macro studio shot in the brand's primary crimson color. Deeply embossed in the center is the brand icon, showing exquisite detail and sharp edges. The wax seal has a slightly irregular, organic shape with characteristic drips and a semi-glossy surface that reflects soft studio light. Background is a dark velvet material that emphasizes the seal's tactile quality. Ultra-detailed, photorealistic, 8K, shallow depth of field with soft bokeh.",
                "Product Shot": "A premium hero product shot of a luxury glass bottle set in a minimalist spa environment. The product is surrounded by smooth natural stones and fresh botanical leaves that highlight its purity. Lighting is soft and directional, creating elegant highlights and subtle shadows on the frosted glass surface. Colors are harmonious with the brand's palette of sage green and cream. 8K, photorealistic, sharp focus, magazine-quality commercial photography.",
                "Billboard": "A photorealistic wide-angle street-level shot of a massive billboard on the side of a modern urban building at golden hour. The billboard features the brand's signature visual style — a bold minimalist illustration on a textured concrete background. Bold sans-serif text reads 'THE FUTURE IS HERE' with the brand logo at the bottom. The billboard uses the brand's core color palette: deep navy, electric blue, and crisp white, with bold typography style. Surrounding the billboard: a gritty city street, brick and glass buildings, warm golden lighting mood, wet reflective pavement, motion-blurred pedestrians. Cinematic 35mm wide shot, ultra-detailed, 8K, photorealistic environment with typographic billboard contrast.",
                "Storefront": "A photorealistic wide-angle street-level shot of a flagship brand store on a busy urban boulevard at night. The storefront features sleek glass and marble facade with the bold brand wordmark dramatically backlit. Large window displays showcase high-fashion silhouettes rendered in the brand's core colors. The facade design is sleek minimalist. Overhead signage reads 'DEFINING TOMORROW' in bold sans-serif on a matte black background. The surrounding street shows a vibrant city at night — glowing streetlamps, neighboring storefronts, motion-blurred pedestrians, wet reflective pavement mirroring the brand's accent color glow. Cinematic 35mm wide shot, ultra-detailed, 8K, architectural photography aesthetic.",
                "Sneakers": "A stunning product photography shot of a pair of brand sneakers floating mid-air at a dynamic angled perspective, dramatically lit against a dark charcoal background with sharp directional studio lighting highlighting every stitch, sole texture, and material detail. The sneakers feature the brand's signature design with a sleek aerodynamic silhouette. Explosive motion energy around the shoe — neon light trails in the brand's signature blue suggesting speed and power. The brand wordmark sits clean in the lower corner in bold white sans-serif. Secondary wide shot shows the sneakers placed on wet reflective concrete in a minimalist studio at night, surrounded by neon puddles and soft mist. Cinematic dual composition, ultra-detailed, 8K, high-fashion editorial product photography aesthetic.",
                "Neon lights": "A cinematic close-up of a glowing neon sign reading the brand name with the brand logo beside it, rendered in vibrant neon tubes matching the brand palette, mounted on a dark brick surface. Soft neon light bleeds onto the wet concrete floor below, creating mirror-like reflections. Surrounding darkness with faint traces of atmospheric ambient glow. Vibrant and electric mood, ultra-detailed, 8K.",
                "Liquid chrome": "A mesmerizing 3D render of the brand icon crafted from molten, highly reflective liquid chrome, suspended in a sleek, minimalist dark void. The liquid metallic surface organically morphs and flows, capturing dynamic, warped reflections from targeted overhead studio lighting. The polished chrome perfectly mirrors subtle traces of the brand's signature vivid crimson and deep sapphire glowing in the surrounding atmosphere. Clean, ultra-modern composition. Ultra-detailed, 8K, photorealistic ray-traced rendering, futuristic and premium luxury aesthetic.",
                "Double exposure": "A breathtaking double exposure portrait merging a sleek silhouetted fashion model with a vibrant, glowing cityscape at night. The model's form acts as a window into the urban environment, with neon streetlights and towering skyscrapers seamlessly blended into their profile. The dominant colors are the brand's signature cyan and deep magenta. High contrast, clean white background, artistic and ethereal, ultra-detailed 8K photography.",
                "Motion blur": "A high-energy, dynamic shot of an elite athlete sprinting across a rain-slicked city bridge, captured with intense cinematic motion blur. The subject is frozen in perfect clarity while the background streaks into horizontal lines of glowing amber streetlights and deep indigo shadows. The brand logo is sharply focused on their apparel. Gritty, visceral action photography, high contrast, 8K resolution, adrenaline-fueled aesthetic.",
                "Infrared": "A dramatic infrared photography style render of the brand logo glowing in false-color infrared tones: brilliant whites, deep magentas, and electric teals, as if radiating invisible heat and energy. The logo floats above a surreal infrared landscape — a twisting forest canopy with glowing white foliage, a dark magenta sky, and a mirror-still lake reflecting the logo's light. Ethereal light rays radiate outward from the logo. The brand wordmark rendered below in bold sans-serif, softly haloed. Hyper-detailed, otherworldly, shot on infrared-converted Nikon, 8K, surreal nature aesthetic.",
                "Pixel art": "A highly detailed, nostalgic 16-bit pixel art illustration featuring the brand logo shining above a cyberpunk cityscape at night. The scene is filled with intricate pixel-perfect textures, glowing neon signs in the brand's core colors, and rain falling in crisp digital streaks. Retro video game aesthetic, isometric perspective, vibrant arcade lighting, masterpieces of pixel graphics, sharp nostalgic atmosphere, 8K resolution digital illustration.",
                "Psychedelic": "A mind-bending psychedelic illustration of the brand icon melting and morphing through a kaleidoscope of hyper-vibrant, highly saturated colors. Swirling, fluid patterns of neon pinks, electric blues, and acid greens create a hypnotic optical illusion. The composition is extremely dense, complex, and symmetrical, featuring surreal cosmic motifs and trippy liquid geometry. Highly detailed, pop-surrealism aesthetic, 8K, vivid hallucinatory energy.",
                "Ukiyo-e": "A stunning traditional Japanese Ukiyo-e woodblock print featuring the brand icon elegantly integrated into a stylized Great Wave or majestic Mount Fuji landscape. Muted, authentic Edo-period color palette with rich indigo blues, vermilion reds, and off-white washi paper texture. Bold, sweeping black ink linework and flattened perspective capture the floating world aesthetic. Intricate woodgrain textures visible in the ink, high contrast, classical masterpiece, 8K, highly detailed art print.",
                "Vaporwave": "A surreal aesthetic Vaporwave 3D render featuring the brand icon as a glowing wireframe hovering over a checkerboard floor. In the background a retro-CG sun sets behind neon grid mountains. Classical Roman marble busts and palm trees flank the composition with nostalgic Windows 95 UI elements floating around. The color palette is dominated by glowing cyan, magenta, and soft pastel pinks. VHS tracking glitch effects, retro-futuristic 1980s synthwave vibe, 8K, highly detailed.",
                "Vintage poster": "A beautifully distressed, Mid-Century Modern vintage advertising poster featuring the brand logo in bold, retro serif typography. The illustration uses offset lithography printing techniques with visible halftone dot patterns, slightly misaligned color registration, and faded, warm retro colors. The paper has an authentic aged texture with subtle creases and yellowed edges. The design is striking and minimalist, capturing the timeless elegance of 1960s graphic design. Ultra-detailed, 8K, nostalgic masterpiece.",
                "Risograph": "A vibrant and textured risograph print of the brand icon, featuring striking, bold graphic shapes overlapping in semi-transparent layers. The composition uses bright fluorescent inks like hot pink, bright yellow, and deep navy blue. The artwork exhibits characteristic risograph imperfections: noticeable stencil grain, organic smudging, and slight misregistration between the color layers. The paper has a thick, tactile matte finish. Highly stylized, indie zine aesthetic, ultra-detailed textural quality, 8K.",
                "Screen print": "An artisanal screen-printed poster graphic featuring the brand icon. The artwork uses bold, flat vector shapes and vibrant spot colors mimicking physical ink layering. Distinct halftone dots add texture to shadows, and the edges of the ink show subtle microscopic bleeding, just like a genuine pull of a squeegee over silk. High contrast, graphical poster art style, handcrafted indie aesthetic, 8K, highly detailed textural rendering.",
                "Vinyl record": "A high-end product lifestyle shot of a beautifully pressed vinyl record spinning on a premium vintage turntable. The brand's striking logo decorates the center label in sharp detail, framed by the grooved black vinyl catching soft, warm studio rim light. An artfully designed record sleeve rests slightly out of focus in the background, featuring the brand's core colors. Audiophile aesthetic, warm analog atmosphere, photorealistic, 8K macro photography.",
                "Botanical": "A lush and elegant botanical flat-lay arrangement, where the brand typography is organically framed by an assortment of rare, exotic foliage, monstera leaves, and delicate fern fronds. The sunlight filters through a canopy overhead, casting natural dappled shadows across the scene. The overall color palette highlights vibrant natural greens set against the brand's subtle accent colors. Ethereal, fresh, organic lifestyle photography, sharp focus on the brand identity, 8K, highly detailed.",
                "Blueprint": "A complex, highly technical cyanotype blueprint of the brand icon. The design is broken down into precise geometric wireframes, architectural drafting lines, grid paper measurements, and mathematical annotations in a crisp white technical font over a deep indigo blue textured paper background. Subtle fading and water-staining at the edges give the document an authentic archival feel. Architectural diagram aesthetic, hyper-detailed drafting precision, 8K, industrial design concept.",
                "Carved stone": "A majestic, close-up architectural shot of the brand logo expertly hand-carved into an ancient, weathered marble slab. The deep V-cut chiseling creates dramatic light and shadow, highlighting the stone's rough, organic texture and subtle natural veining. Flecks of gold leaf remain in the deepest crevices, catching the warm, directional sunlight. Classical antiquity aesthetic, monumental and enduring, photorealistic macro photography, 8K, highly detailed textural focus.",
                "Enamel pin": "A highly detailed macro product shot of a premium hard enamel pin shaped like the brand logo, pinned to a thick, dark navy denim jacket. The pin features polished gold metal linework containing glossy, perfectly smooth hard enamel in the brand's vibrant core colors. Studio lighting reflects off the highly reflective metal edges, creating sharp, brilliant highlights while softly illuminating the fabric texture beneath. Photorealistic, 8K resolution, tangible merchandise aesthetic with shallow depth of field.",
                "Sticker sheet": "A lifestyle macro shot of a glossy vinyl die-cut sticker of the brand logo, partially peeled from a crisp white sticker sheet. The sticker features vibrant CMYK printing with a subtle holographic foil edge catching rainbow reflections under bright studio lighting. The brand's signature colors pop vividly. The sticker sits on a clean, pastel-colored desk surface alongside other stylized brand icons. Playful, indie merchandising aesthetic, photorealistic 8K, sharp focus on the adhesive edge.",
                "Embroided patch": "An ultra-detailed macro photography shot of a high-quality embroidered patch featuring the brand logo, boldly ironed onto heavily textured vintage canvas. The patch uses thick, raised satin stitching in the brand's exact colors, creating a dense, tactile 3D relief. Loose threads and subtle fraying at the laser-cut edge add a rugged, authentic feel. Warm, angled studio lighting highlights the overlapping thread structures. Heritage aesthetic, tangible and organic, 8K, extreme fabric detail.",
                "Terrazzo": "A stunning architectural rendering of the brand logo seamlessly integrated into a highly polished Terrazzo flooring context. The base cement is a soft, warm neutral tone, embedded with irregular chunks of Italian marble, colored glass, and quartz perfectly matching the brand's core color palette. Bright, diffused daylight reflects off the smooth surface, revealing intricate optical depth within each aggregate stone. Modernist architectural aesthetic, clean luxury, photorealistic textural detail, 8K."
            };
            setInput(aestheticPrompts[topic] || topic);
            return;
        }
 
        setActiveIdea(topic);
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
            setActiveIdea(null);
            setIsThinking(false);
            setThinkingStage(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage();
    };

    // Determine if we should show the full-screen loader
    const isLoading = authChecking || isSwitching || (!!id && !brandData) || (!!activeTeamId && !id && loadingWorkspaces);

    if (isLoading) {
        return (
            <div className="fixed inset-0 z-[1000] bg-[#000] flex flex-col items-center justify-center">
                <div className="animate-pulse">
                    <Image
                        src="/icon.webp"
                        alt="Ore loader"
                        width={44}
                        height={44}
                        priority
                    />
                </div>
            </div>
        );
    }

    if (isTeamEmpty) {
        return (
            <div className="h-screen w-full bg-black overflow-hidden relative">
                <TeamEmptyState 
                    isAdmin={isAdmin}
                    onCreateNew={() => setIsCreateTeamBrandOpen(true)}
                    onImport={() => setIsImportBrandOpen(true)}
                    onBack={handleBackToPersonal}
                />
                
                <CreateTeamBrandModal
                    id="create-team-brand-modal"
                    open={isCreateTeamBrandOpen}
                    onClose={() => setIsCreateTeamBrandOpen(false)}
                    onConfirm={(url) => {
                        setExtractionUrl(url);
                        setIsExtracting(true);
                        setIsCreateTeamBrandOpen(false);
                    }}
                />

                <ImportBrandToTeamModal
                    open={isImportBrandOpen}
                    onClose={() => setIsImportBrandOpen(false)}
                    userId={userId}
                    activeTeamId={activeTeamId}
                    onSuccess={() => {
                        window.location.href = `/team/${activeTeamId}/brand`;
                    }}
                />

                {isSwitching && (
                    <div className="fixed inset-0 z-[1000] bg-[#000] flex flex-col items-center justify-center animate-out fade-out duration-500 fill-mode-forwards">
                        <div className="animate-pulse">
                            <Image src="/icon.webp" alt="Ore loader" width={44} height={44} />
                        </div>
                    </div>
                )}
            </div>
        );
    }

    const handleDownloadMP4 = async (vid: any) => {
        if (isRenderingVideoId) return;
        
        try {
            setIsRenderingVideoId(vid.id);
            setRenderingStep("Initializing...");
            
            // Move to rendering quickly since the server will spend most time there
            setTimeout(() => setRenderingStep("Rendering..."), 3000);

            const response = await fetch('/api/video/render', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: vid.code,
                    assets: {
                        logoUrl: brandData?.logo_url,
                        userImages: vid.assets || []
                    },
                    duration: vid.duration || 300,
                    width: vid.dimensions?.includes("(9:16)") ? 1080 : vid.dimensions?.includes("(1:1)") ? 1080 : 1920,
                    height: vid.dimensions?.includes("(9:16)") ? 1920 : vid.dimensions?.includes("(1:1)") ? 1080 : 1080
                })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.details || "Failed to render video");
            }

            setRenderingStep("Downloading...");
            const blob = await response.blob();
            
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ore-remotion-video.mp4`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

        } catch (error: any) {
            console.error("Download Error:", error);
            alert(error.message || "An error occurred while rendering the video.");
        }
    };


    return (
        <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
            {/* Left Sidebar Section */}
            {!isExtracting && (
                <div 
                    className={`flex flex-col bg-[#050505] h-full transition-all duration-200 ease-in-out ${
                        isSidebarOpen ? "w-[240px]" : "w-[66px]"
                    }`}
                >
                    {/* Header */}
                    <div className={`flex items-center gap-2 px-4 h-[56px] flex-shrink-0 ${!isSidebarOpen && "justify-center"}`}>
                        {isSidebarOpen ? (
                            <>
                                <button 
                                    onClick={handleBackToPersonal}
                                    className="p-0"
                                >
                                    <Image
                                        src="/icon.webp"
                                        alt="Ore logo"
                                        width={28}
                                        height={28}
                                    />
                                </button>
                                <span className="text-[#555] text-md">/</span>
                                <div className="flex-1 flex items-center gap-2 group justify-center cursor-pointer overflow-hidden hover:bg-white/5 rounded-md px-1 py-1 transition-all duration-200" onClick={() => setIsWorkspaceSelectorOpen(!isWorkspaceSelectorOpen)}>
                                    <span className="text-sm font-medium text-white/90 truncate font-archivo">
                                        {activeTeamId === null ? "Personal" : `Team ${userTeams.find(t => t.id === activeTeamId)?.name || ""}`}
                                    </span>
                                    <ChevronsUpDown className={`w-3.5 h-3.5 text-[#555] group-hover:text-[#888] transition-all duration-200 ${isWorkspaceSelectorOpen ? "rotate-180" : ""}`} />
                                </div>
                                <button 
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="p-2.5 hover:bg-white/5 rounded-md transition-colors duration-300 text-[#888] hover:text-white"
                                >
                                    <PanelLeft className="w-4 h-4" />
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={handleBackToPersonal}
                                className="transition-transform"
                            >
                                <Image
                                    src="/icon.webp"
                                    alt="Ore logo"
                                    width={28}
                                    height={28}
                                />
                            </button>
                        )}
                    </div>

                    {/* Nav Items */}
                    <div className={`flex-1 ${isSidebarOpen ? "overflow-y-auto" : "overflow-y-visible"} ${isSidebarOpen ? "px-2" : "px-0"} py-2 space-y-6 scroll-hidden`}>
                        {/* Main Group */}
                        <div className="space-y-1">
                            <SidebarTab 
                                id="overview" 
                                icon={<ListStart className="w-[16px] h-[16px]" />} 
                                label="Get Started" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("overview")} 
                            />
                            <SidebarTab 
                                id="images" 
                                icon={<LucideImage className="w-[16px] h-[16px]" />} 
                                label="Images" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("images")} 
                            />
                            <SidebarTab 
                                id="videos" 
                                icon={<Video className="w-[16px] h-[16px]" />} 
                                label="Videos" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("videos")} 
                            />
                            <SidebarTab 
                                id="brand-chat" 
                                icon={<MessageCircle className="w-[16px] h-[16px]" />} 
                                label="Brand Chat" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("brand-chat")} 
                            />
                            <SidebarTab 
                                id="ideas" 
                                icon={<Lightbulb className="w-[16px] h-[16px]" />} 
                                label="Ideas" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("ideas")} 
                            />
                            <SidebarTab 
                                id="curated" 
                                icon={<Star className="w-[16px] h-[16px]" />} 
                                label="Curated Aesthetics" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("curated")} 
                            />
                             <SidebarTab 
                                id="ad-library" 
                                icon={<LayoutTemplate className="w-[16px] h-[16px]" />} 
                                label="Ad Library" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => {
                                    setActiveSidebarTab("ad-library");
                                }} 
                            />
                            <SidebarTab 
                                id="skills" 
                                icon={<Wand2 className="w-[16px] h-[16px]" />} 
                                label="Skills" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => setActiveSidebarTab("skills")} 
                            />
                        </div>

                        <div className="h-[1px] bg-white/5 mx-2" />

                        {/* Assets Group */}
                        <div className="space-y-1">
                            <SidebarTab 
                                id="uploads" 
                                icon={<Upload className="w-[16px] h-[16px]" />} 
                                label="Uploads" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => {
                                    setActiveSidebarTab("uploads");
                                    const brandId = id || "be64e454-89c2-4e80-8da4-93dbd3fb9c17";
                                    router.push(`/brand/${brandId}?view=uploads`, { scroll: false });
                                }} 
                            />
                            <SidebarTab 
                                id="brand" 
                                icon={<SwatchBook className="w-[16px] h-[16px]" />} 
                                label="Brand" 
                                isExpanded={isSidebarOpen} 
                                activeTab={activeSidebarTab} 
                                onClick={() => {
                                    setActiveSidebarTab("brand");
                                    const brandId = id || "be64e454-89c2-4e80-8da4-93dbd3fb9c17";
                                    router.push(`/brand/${brandId}?view=brand_details`, { scroll: false });
                                }} 
                            />
                        </div>
                    </div>

                    {/* Footer Nav */}
                    <div className={`px-2 py-3 border-t border-[#aeaeae]/10 space-y-1 ${!isSidebarOpen && "flex flex-col items-center"}`}>
                        <SidebarTab 
                            id="feedback" 
                            icon={<MessageSquareQuote className="w-[16px] h-[16px]" />} 
                            label="Feedback" 
                            isExpanded={isSidebarOpen} 
                            activeTab="" 
                            onClick={() => setIsFeedbackOpen(true)} 
                        />
                        <div className="relative group/tooltip">
                            <button
                                onClick={() => window.open("https://discord.gg/MdKNgxwMHg", "_blank")}
                                className={`flex items-center transition-all duration-200 group text-[#888] hover:bg-white/5 hover:text-white ${
                                    isSidebarOpen ? "w-full px-3 py-[10px] rounded-lg justify-between" : "w-9 h-9 rounded-md justify-center mx-auto"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <DiscordIcon className="w-[16px] h-[16px] text-[#888] group-hover:text-white" />
                                    {isSidebarOpen && <span className="text-[14px] font-medium font-archivo">Discord</span>}
                                </div>
                                {isSidebarOpen && <ArrowUpRight className="w-3.5 h-3.5 text-[#444] group-hover:text-white transition-colors" />}
                            </button>
                            {!isSidebarOpen && (
                                <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#0a0a0a] border border-white/10 text-white text-[12px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-[999] translate-x-[-10px] group-hover/tooltip:translate-x-0 font-archivo">
                                    Discord
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Right Main Section */}
            <div className={`flex-1 flex flex-col bg-[#050505] relative transition-all duration-200 ease-in-out ${!isSidebarOpen ? "pl-2" : ""}`}>
                {/* Header/Top Bar */}
                {!isExtracting && !isTeamEmpty && (
                    <div className="relative z-20 flex items-center justify-between pl-4 pr-3 pt-1 pb-1 bg-[#050505]">
                        <div className="flex items-center gap-4" id="workspace-selector">
                            {!isSidebarOpen && (
                                <button 
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="p-2.5 hover:bg-white/5 rounded-md transition-colors text-[#888] hover:text-white"
                                >
                                    <PanelLeft className="w-4 h-4" />
                                </button>
                            )}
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
                                                            router.push(activeTeamId ? `/team/${activeTeamId}/brand/${ws.id}` : `/brand/${ws.id}`);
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
                                                        <div className="flex-1 flex flex-col min-w-0 pr-4">
                                                            <span className="text-[12px] font-archivo text-white truncate font-medium">{ws.title}</span>
                                                            <span className="text-[10px] font-archivo text-[#666] truncate">{ws.url.replace(/^https?:\/\//, "")}</span>
                                                        </div>
                                                        {activeTeamId === null && userTeams.length > 0 && ws.id && (
                                                            <div
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setMoveTeamBrandId(ws.id);
                                                                    setIsWorkspaceSelectorOpen(false);
                                                                }}
                                                                className="flex-shrink-0 text-[9px] font-semibold text-[#C68E17] hover:text-[#fff] transition-colors cursor-pointer border border-[#C68E17]/20 bg-[#C68E17]/10 px-1.5 py-0.5 rounded hover:bg-[#C68E17]"
                                                            >
                                                                Move
                                                            </div>
                                                        )}
                                                        {activeTeamId !== null && isAdmin && ws.id && (
                                                            <div
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setMovePersonalBrandId(ws.id);
                                                                    setIsWorkspaceSelectorOpen(false);
                                                                }}
                                                                className="flex-shrink-0 text-[9px] font-semibold text-[#C68E17] hover:text-[#fff] transition-colors cursor-pointer border border-[#C68E17]/20 bg-[#C68E17]/10 px-1.5 py-0.5 rounded hover:bg-[#C68E17]"
                                                            >
                                                                Move Back
                                                            </div>
                                                        )}                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Direct Delete Workspace Button */}
                            {!isExtracting && isAdmin && workspaces.length > 0 && (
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
                            {isAdmin && (
                            <button
                                id="walkthrough-consult"
                                type="button"
                                onClick={() => {
                                    if (currentPlanId === 'free') {
                                        setIsPricingOpen(true);
                                        return;
                                    }
                                    setIsConsultOpen(true);
                                }}
                                className="flex items-center gap-1.5 font-archivo text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors relative"
                            >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Brand Chat</span>
                                {currentPlanId === 'free' && (
                                    <div className="absolute -top-1 -right-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-3.5 h-3.5">
                                            <path fill="white" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/>
                                        </svg>
                                    </div>
                                )}
                            </button>
                            )}                            {isAdmin && (
                            <button
                                type="button"
                                onClick={() => setIsCreateNewOpen(true)}
                                className="flex items-center gap-1 font-archivo text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                <span>New Brand</span>
                            </button>
                            )}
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
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <div className="font-archivo text-sm font-semibold text-white">{userName}</div>
                                                <span className="px-1.5 py-0.5 rounded-[4px] bg-[#C68E17]/20 border border-[#C68E17]/30 text-[#C68E17] text-[9px] font-bold uppercase tracking-wider">
                                                    {planName}
                                                </span>
                                            </div>
                                            <div className="font-archivo text-xs text-[#9a9a9a]">{userEmail}</div>
                                        </div>
                                        <div className="py-1 px-1">
                                             {activeTeamId ? (
                                                isAdmin && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setIsProfileOpen(false);
                                                            setIsTeamSettingsOpen(true);
                                                        }}
                                                        className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                                    >
                                                        <Cog className="w-4 h-4 text-[#cfcfcf]" /> Team Settings
                                                    </button>
                                                )
                                            ) : (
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
                                            )}
                                            {activeTeamId && isAdmin && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsManageTeamOpen(true);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                                >
                                                    <Kanban className="w-4 h-4 text-[#cfcfcf]" /> Manage Members
                                                </button>
                                            )}
                                            
                                            <div className="relative group">
                                                {userTeams.length > 0 ? (
                                                    <div className="w-full flex items-center justify-between px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left cursor-default">
                                                        <div className="flex items-center gap-3">
                                                            <UsersRound className="w-4 h-4 text-[#cfcfcf]" /> Switch Team
                                                            <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-tight">
                                                                SCALE
                                                            </span>
                                                        </div>
                                                            
                                                            <ChevronRight className="w-4 h-4 text-[#cfcfcf]" />
                                                    </div>
                                                ) : (
                                                    isAdmin && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setIsProfileOpen(false);
                                                                            if (currentPlanId.toLowerCase().startsWith('scale')) {
                                                                                setIsInviteTeamOpen(true);
                                                                            } else {
                                                                                setIsPricingOpen(true);
                                                                            }
                                                            }}
                                                            className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                                        >
                                                            <div className="flex items-center justify-between w-full">
                                                                <div className="flex items-center gap-3">
                                                                    <UsersRound className="w-4 h-4 text-[#cfcfcf]" /> Invite Team
                                                                </div>
                                                                <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-tight">
                                                                    SCALE
                                                                </span>
                                                            </div>
                                                        </button>
                                                    )
                                                )}
                                                
                                                {userTeams.length > 0 && (
                                                    <div className="absolute right-full top-0 mr-1 w-56 rounded-lg border border-[#333] bg-[#111] shadow-[0_0_40px_rgba(0,0,0,0.8)] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto transition-all duration-200 z-50 overflow-hidden">
                                                        <div className="px-3 py-2 pb-0 bg-[#161616] border-b border-[#222]">
                                                            <div className="text-[9px] font-semibold text-[#888] font-archivo uppercase tracking-wider mb-1">Your Teams</div>
                                                        </div>
                                                        <div className="p-1.5 max-h-[60vh] overflow-y-auto custom-scrollbar">
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setIsSwitching(true);
                                                                    setActiveTeamId(null);
                                                                    setWorkspaces([]);
                                                                    setBrandData(null);
                                                                    if (userId) fetchAllWorkspaces(userId, null);
                                                                    setIsProfileOpen(false);
                                                                    router.push("/brand");
                                                                }}                                                                className="w-full flex items-center justify-between gap-3 px-2 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#222] transition-colors text-left"
                                                            >
                                                                <div className="flex items-center gap-3 truncate">
                                                                    <div className="w-5 h-5 rounded-md bg-[#222] border border-[#333] flex items-center justify-center shrink-0">
                                                                        <UsersRound className="w-3 h-3 text-[#cfcfcf]" />
                                                                    </div>
                                                                    <span className="truncate">Personal Workspace</span>
                                                                </div>
                                                                {activeTeamId === null && <Check className="w-4 h-4 text-[#c68e17] shrink-0" />}
                                                            </button>
                                                            <div className="h-[1px] bg-[#222] my-1 mx-1" />
                                                            {userTeams.map(team => (
                                                                <button
                                                                    key={team.id}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        if (getPlanLevel(currentPlanId) < 3) {
                                                                            setIsPricingOpen(true);
                                                                            return;
                                                                        }
                                                                        setIsSwitching(true);
                                                                        setActiveTeamId(team.id);
                                                                        setWorkspaces([]);
                                                                        setBrandData(null);
                                                                        if (userId) fetchAllWorkspaces(userId, team.id);
                                                                        setIsProfileOpen(false);
                                                                        router.push(`/team/${team.id}/brand`);
                                                                    }}
                                                                    className="w-full flex items-center justify-between gap-3 px-2 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#222] transition-colors text-left"
                                                                >
                                                                    <div className="flex items-center gap-3 truncate">
                                                                        <div className="w-5 h-5 rounded-md bg-[#222] border border-[#333] flex items-center justify-center shrink-0">
                                                                            <UsersRound className="w-3 h-3 text-[#cfcfcf]" />
                                                                        </div>
                                                                        <span className="truncate">{team.name}</span>
                                                                    </div>
                                                                    {activeTeamId === team.id && <Check className="w-4 h-4 text-[#c68e17] shrink-0" />}
                                                                </button>
                                                            ))}
                                                            {isAdmin && (
                                                                <>
                                                                    <div className="h-[1px] bg-[#222] my-1 mx-1" />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setIsProfileOpen(false);
                                                                            if (currentPlanId.toLowerCase().startsWith('scale')) {
                                                                                setIsInviteTeamOpen(true);
                                                                            } else {
                                                                                setIsPricingOpen(true);
                                                                            }
                                                                        }}
                                                                        className="w-full flex items-center justify-center gap-2 px-2 rounded-md py-2 mt-1 font-archivo text-xs text-[#fff] hover:text-white hover:bg-[#222] hover:border-[#c68e17]/30 transition-colors text-center"
                                                                    >
                                                                        <Plus className="w-3 h-3" /> Create Team
                                                                    </button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            {isAdmin && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    setIsBillingOpen(true);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <CreditCard className="w-4 h-4 text-[#cfcfcf]" /> Manage Subscription
                                            </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => window.open("https://discord.gg/MdKNgxwMHg", "_blank")}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <DiscordIcon className="w-4 h-4 text-[#cfcfcf]" /> Contact on Discord
                                            </button>
                                            
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    setIsUsageOpen(true);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <BarChart3 className="w-4 h-4 text-[#cfcfcf]" /> Usage
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    setIsFeedbackOpen(true);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                                            >
                                                <MessageSquareQuote className="w-4 h-4 text-[#cfcfcf]" /> Share Feedback
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleSignOut}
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
                    <div className="flex-1 relative overflow-hidden h-full bg-[#050505]">
                        <div className="absolute inset-0 overflow-y-auto scroll-hidden p-0 md:p-4 pb-48 bg-[#0f0f0f] rounded-tl-[24px]">
                            {activeSidebarTab === "uploads" ? (() => {
                                // Collect all unique uploaded/reference images
                                const uploadedImages = Array.from(new Set(
                                    images.flatMap(img => img.reference_assets || []).filter(Boolean)
                                ));
                                const totalCount = uploadedImages.length;
                                const estimatedSizeMB = (totalCount * 0.15).toFixed(1);
                                
                                return (
                                    <div className="w-full max-w-5xl mx-auto p-4 md:p-4 space-y-6">
                                        {/* Header */}
                                        <div className="flex items-center justify-end">
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-3 text-[#888] font-archivo text-xs">
                                                    <span>{totalCount} image{totalCount !== 1 ? 's' : ''}</span>
                                                    <span className="w-[3px] h-[3px] rounded-full bg-[#888]" />
                                                    <span>~{estimatedSizeMB} MB</span>
                                                </div>
                                            </div>
                                        </div>

                                        {totalCount === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-12 text-center space-y-0">
                                                <div className="w-20 h-20 flex items-center justify-center">
                                                    <Upload className="w-10 h-10 text-[#888]" />
                                                </div>
                                                <div className="space-y-2">
                                                    <h3 className="text-lg font-archivo font-medium text-[#888]">No uploads yet</h3>
                                                    <p className="text-sm text-[#555] max-w-xs">Images you upload as references for generation will appear here.</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
                                                {uploadedImages.map((img, i) => (
                                                    <div
                                                        key={i}
                                                        className="break-inside-avoid rounded-lg overflow-hidden border border-white/5 bg-[#121212] group cursor-pointer transition-all hover:border-white/10"
                                                        onClick={() => setSelectedImageForExpand(img)}
                                                    >
                                                        <img
                                                            src={img}
                                                            alt={`Upload ${i + 1}`}
                                                            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })() : activeSidebarTab === "brand" ? (
                                <div className="w-full max-w-3xl mx-auto p-4 md:p-6 space-y-6">
                                    {brandData ? (
                                        <div className="space-y-16">
                                            {/* Identity Section */}
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-2xl font-playfair font-medium text-white">Brand Identity</h2>
                                                </div>
                                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                                    <div className="w-full md:w-[200px] rounded-lg flex items-center justify-center p-2 border border-white/5 group relative overflow-hidden">
                                                        {brandData.logo_url ? (
                                                            <>
                                                                <img src={brandData.logo_url} alt="Logo" className="max-w-full max-h-full object-contain relative z-10" />
                                                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20 backdrop-blur-xl">
                                                                    <button 
                                                                        onClick={() => setIsLogoModalOpen(true)}
                                                                        className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-white/90 rounded-md text-sm text-black backdrop-blur-md transition-all duration-300 font-medium"
                                                                    >
                                                                        <Maximize className="w-4 h-4" />
                                                                        View
                                                                    </button>
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <div className="text-[#333] font-archivo text-xs uppercase tracking-widest relative z-10">Asset Missing</div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 space-y-6">
                                                        <div className="space-y-2">
                                                            <a 
                                                                href={brandData.site_url?.startsWith('http') ? brandData.site_url : `https://${brandData.site_url}`} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer"
                                                                className="group/link inline-flex items-center gap-1.5 text-md font-archivo font-medium text-white hover:text-[#C68E17] transition-all tracking-tight"
                                                            >
                                                                {brandData.site_url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                                                                <ArrowUpRight className="w-4 h-4 text-[#444] opacity-0 group-hover/link:opacity-100 group-hover/link:text-[#888] transition-all transform translate-y-1 -translate-x-1 group-hover/link:translate-y-0 group-hover/link:translate-x-0" />
                                                            </a>
                                                            <p className="text-sm font-medium text-[#aaa] max-w-lg font-archivo">
                                                                {brandData.summary || "No description available."}
                                                            </p>
                                                        </div>
                                                        {brandData.tagline && (
                                                            <div className="space-y-2">
                                                                <div className="text-[11px] font-semibold text-[#666] uppercase font-archivo">Tagline</div>
                                                                <div className="text-sm text-[#aaa] font-archivo font-medium">"{brandData.tagline}"</div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Design Language Section */}
                                            <div className="space-y-8">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-2xl font-playfair font-medium text-white">Design Language</h2>
                                                </div>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                    {/* LEFT COLUMN: Colors & Fonts */}
                                                    <div className="space-y-8">
                                                        <div className="space-y-4">
                                                            <div className="text-[11px] font-semibold text-[#666] uppercase font-archivo">Brand Colors</div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {brandData.colors?.map((color: string, idx: number) => (
                                                                    <div key={idx} className="group relative">
                                                                        <div 
                                                                            className="w-12 h-12 rounded-md border border-white/5" 
                                                                            style={{ backgroundColor: color }}
                                                                        />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-4">
                                                            <div className="text-[11px] font-semibold text-[#666] uppercase font-archivo">Typography</div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {brandData.fonts?.map((font: string, idx: number) => (
                                                                    <div key={idx} className="border border-white/10 rounded-lg px-3 py-1.5 flex items-center gap-1">
                                                                        <span className="text-[13px] font-archivo text-white">{font}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* RIGHT COLUMN: Tone & Aesthetic */}
                                                    <div className="space-y-8">
                                                        <div className="space-y-4">
                                                            <div className="text-[11px] font-semibold text-[#444] uppercase font-archivo">Brand Tone</div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {brandData.tone?.map((t: string, idx: number) => (
                                                                    <span key={idx} className="px-3 py-1.5 border border-white/10 rounded-lg text-[13px] font-archivo text-white capitalize">
                                                                        {t}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-4">
                                                            <div className="text-[11px] font-semibold text-[#444] uppercase font-archivo">Visual Aesthetic</div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {(Array.isArray(brandData.aesthetic) ? brandData.aesthetic : []).map((a: string, idx: number) => (
                                                                    <span key={idx} className="px-3 py-1.5 border border-white/10 rounded-lg text-[13px] font-archivo text-white capitalize">
                                                                        {a}
                                                                    </span>
                                                                ))}
                                                                {(!brandData.aesthetic || brandData.aesthetic.length === 0) && (
                                                                    <p className="text-[13px] text-[#555] font-archivo italic">No aesthetic tags defined.</p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
                                            <div className="w-20 h-20 bg-[#121212] rounded-full flex items-center justify-center border border-white/5">
                                                <SwatchBook className="w-10 h-10 text-[#333]" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-xl font-archivo font-medium text-white/90 tracking-tight">No Brand Strategy Loaded</h3>
                                                <p className="text-sm text-[#555] max-w-sm">Connect a website or upload a brand guide to generate on-brand assets.</p>
                                            </div>
                                            <button 
                                                onClick={() => setIsLibraryOpen(true)}
                                                className="px-6 py-2.5 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg text-sm font-medium transition-all"
                                            >
                                                Extract Brand Details
                                            </button>
                                        </div>
                                    )}
                                </div>
                                ) : activeSidebarTab === "ideas" ? (
                                <div className="w-full h-full overflow-y-auto scroll-hidden">
                                    <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-12">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-1">
                                                <h2 className="text-2xl font-playfair font-medium text-white">Creative Ideas</h2>
                                                <p className="text-sm text-[#888] font-archivo">
                                                    Get inspiration for your brand assets across different categories
                                                </p>
                                            </div>
                                        </div>

                                        {/* Content Groups */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-20">
                                            {/* Social Media */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Hash className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Social Media</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "LinkedIn Post", icon: <LinkedinIcon /> },
                                                        { name: "Instagram Story", icon: <InstagramIconSub /> },
                                                        { name: "Twitter/X Post", icon: <XIconSub /> },
                                                        { name: "YouTube Thumbnail", icon: <YoutubeIcon /> },
                                                        { name: "Facebook Post", icon: <FacebookIcon /> },
                                                        { name: "Pinterest Pin", icon: <PinterestIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Advertising */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Megaphone className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Advertising</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Display Ad", icon: <Monitor className="w-3 h-3" /> },
                                                        { name: "Social Media Ad", icon: <Smartphone className="w-3 h-3" /> },
                                                        { name: "Promo Banner", icon: <FolderIcon /> },
                                                        { name: "Sale Event", icon: <TagIcon /> },
                                                        { name: "Billboard Ad", icon: <Hash className="w-3 h-3" /> },
                                                        { name: "Coupon / Voucher", icon: <TicketIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Announcement */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Bell className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Announcement</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Product Launch", icon: <Sparkles className="w-3 h-3" /> },
                                                        { name: "Event Invite", icon: <CalendarIcon /> },
                                                        { name: "Milestone", icon: <StarIcon /> },
                                                        { name: "Hiring Poster", icon: <UserPlusIcon /> },
                                                        { name: "Coming Soon", icon: <ClockIcon /> },
                                                        { name: "Seasonal / Holiday", icon: <GiftIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Blog & Content */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <FileText className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Blog & Content</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Blog Hero Image", icon: <ImageIconSub /> },
                                                        { name: "Newsletter Header", icon: <Mail className="w-3 h-3" /> },
                                                        { name: "Case Study Cover", icon: <PenTool className="w-3 h-3" /> },
                                                        { name: "Podcast Cover", icon: <MicIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Quote Card */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Quote className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Quote Card</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Customer Testimonial", icon: <QuoteIconSub /> },
                                                        { name: "Thought Leadership", icon: <Star className="w-3 h-3" /> },
                                                        { name: "Team Spotlight", icon: <UsersIcon /> },
                                                        { name: "Inspirational Quote", icon: <SparkleIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Infographic */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <BarChart3 className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Infographic</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Data Visualization", icon: <ClockIcon /> },
                                                        { name: "Process Explainer", icon: <CheckCircleIcon /> },
                                                        { name: "Comparison Chart", icon: <ScaleIcon /> },
                                                        { name: "Stats Highlight", icon: <TrendingUpIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Profile Banner */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Layout className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Profile Banner</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "LinkedIn Banner", icon: <LinkedinIcon /> },
                                                        { name: "Twitter/X Header", icon: <XIconSub /> },
                                                        { name: "YouTube Channel Art", icon: <YoutubeIcon /> },
                                                        { name: "Facebook Cover", icon: <FacebookIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Product Shot */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Package className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Product Shot</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Hero Product Shot", icon: <Maximize className="w-3 h-3" /> },
                                                        { name: "Lifestyle Shot", icon: <HeartIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Merchandise */}
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 px-1">
                                                    <Shirt className="w-4 h-4 text-[#fff]" />
                                                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Merchandise</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        { name: "Streetwear Hoodie", icon: <ShirtIconSub /> },
                                                        { name: "Minimalist Tee", icon: <ShirtIconSub /> },
                                                        { name: "Tote Bag", icon: <BagIcon /> },
                                                        { name: "Cap & Hat", icon: <CrownIcon /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ) : activeSidebarTab === "brand-chat" ? (
                                <div className="w-full h-full flex flex-col">
                                    <style jsx global>{`
                                        @keyframes shimmer {
                                            0% { background-position: 200% center; }
                                            100% { background-position: -200% center; }
                                        }
                                        .text-shimmer {
                                            background: linear-gradient(
                                                90deg,
                                                #666 0%,
                                                #666 40%,
                                                #fff 50%,
                                                #666 60%,
                                                #666 100%
                                            );
                                            background-size: 200% auto;
                                            color: transparent;
                                            -webkit-background-clip: text;
                                            background-clip: text;
                                            animation: shimmer 3s linear infinite;
                                        }
                                    `}</style>

                                    {/* Messages Area */}
                                    <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                                        <div className="max-w-3xl mx-auto w-full flex flex-col h-full">
                                            {brandChatMessages.length === 0 ? (
                                                <div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-0 -mt-0">
                                                    <motion.div
                                                        initial={{ scale: 0.8, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        transition={{ duration: 0.5 }}
                                                        className="mb-3"
                                                    >
                                                        <div className="w-16 h-16 flex items-center justify-center relative overflow-hidden group">
                                                            <div className="absolute inset-0 transition-opacity" />
                                                            <Image src="/icon.webp" alt="Ore" width={36} height={36} style={{ opacity: 0.8 }} />
                                                        </div>
                                                    </motion.div>
                                                    <motion.div
                                                        initial={{ y: 10, opacity: 0 }}
                                                        animate={{ y: 0, opacity: 1 }}
                                                        transition={{ delay: 0.2, duration: 0.5 }}
                                                    >
                                                        <h4 className="text-white font-archivo text-lg mb-1">Consult with Ore</h4>
                                                        <p className="text-[#666] font-archivo text-sm max-w-[300px] leading-relaxed">
                                                            I have context about <span className="text-[#c68e17]">{formatUrl(brandData?.site_url) || "your brand"}</span>. Ask me anything to get started.
                                                        </p>
                                                    </motion.div>
                                                </div>
                                            ) : (
                                                <div className="space-y-5 pb-10">
                                                    {brandChatMessages.map((msg, idx) => (
                                                        <motion.div
                                                            key={idx}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ duration: 0.4 }}
                                                            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                                        >
                                                            {msg.role === "assistant" && (
                                                                <div className="rounded-md overflow-hidden flex-shrink-0 mt-0 relative">
                                                                    <Image src="/icon.webp" alt="Ore" width={26} height={26} className="object-cover" />
                                                                </div>
                                                            )}

                                                            <div
                                                                className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13.2px] font-archivo leading-relaxed break-words break-all whitespace-pre-wrap ${msg.role === "user"
                                                                    ? "bg-[#C68E17] text-white"
                                                                    : "bg-[#1a1a1a] border border-[#333] text-[#ccc]"
                                                                    }`}
                                                            >
                                                                {msg.content.split(/(###[^\n]+|\*\*[^*]+\*\*|[\s\n]*---[\s\n]*|^[ \t]*[-*][ \t]+[^\n]+)/gm).map((part, i) => {
                                                                    if (!part) return null;
                                                                    if (part.includes('---')) return <div key={i} className="h-4" />;

                                                                    if (part.startsWith('###')) {
                                                                        const cleanHeader = part.slice(3).replace(/\*\*/g, '').trim();
                                                                        return <h2 key={i} className="text-base font-bold mt-2">{cleanHeader}</h2>;
                                                                    }
                                                                    if (part.startsWith('**') && part.endsWith('**')) {
                                                                        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
                                                                    }
                                                                    const trimmed = part.trim();
                                                                    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                                                                        const bulletContent = trimmed.slice(2).trim();
                                                                        return (
                                                                            <div key={i} className="flex gap-2 items-start group/bullet">
                                                                                <div className="w-1 h-1 rounded-full bg-[#fff] mt-[7px] flex-shrink-0" />
                                                                                <div className="flex-1">
                                                                                    {bulletContent.split(/(\*\*[^*]+\*\*)/g).map((subPart, si) => {
                                                                                        if (subPart.startsWith('**') && subPart.endsWith('**')) {
                                                                                            return <strong key={si} className="font-semibold">{subPart.slice(2, -2)}</strong>;
                                                                                        }
                                                                                        return subPart;
                                                                                    })}
                                                                                </div>
                                                                            </div>
                                                                        );
                                                                    }
                                                                    return part;
                                                                })}
                                                            </div>

                                                            {msg.role === "user" && (
                                                                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mt-0 relative">
                                                                    <Image src="/uploads/pfp.webp" alt="User" fill className="object-cover" />
                                                                </div>
                                                            )}
                                                        </motion.div>
                                                    ))}
                                                    
                                                    {/* Processing Status Indicator */}
                                                    <AnimatePresence mode="wait">
                                                        {consultProcessingStep !== "idle" && (
                                                            <motion.div
                                                                initial={{ opacity: 0, y: 10 }}
                                                                animate={{ opacity: 1, y: 0 }}
                                                                exit={{ opacity: 0, y: -10 }}
                                                                className="flex items-center gap-3"
                                                            >
                                                                <div className="rounded-md overflow-hidden flex-shrink-0 relative">
                                                                    <Image src="/icon.webp" alt="Ore" width={26} height={26} className="object-cover" />
                                                                </div>
                                                                <motion.span
                                                                    key={consultProcessingStep}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    exit={{ opacity: 0, x: 10 }}
                                                                    className="text-xs font-archivo text-shimmer"
                                                                >
                                                                    {getStatusText()}
                                                                </motion.span>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                    <div ref={brandChatMessagesEndRef} />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Input Area */}
                                    <div className="p-4 pb-6 mx-auto w-full max-w-3xl">
                                        <div className="flex items-end gap-2 bg-[#161616] border border-[#2a2a2a] rounded-xl p-2 pl-4 shadow-inner focus-within:border-[#c68e17]/30 transition-colors">
                                            <textarea
                                                value={brandChatInput}
                                                onChange={(e) => setBrandChatInput(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter" && !e.shiftKey) {
                                                        e.preventDefault();
                                                        handleBrandChatSend();
                                                    }
                                                }}
                                                disabled={consultProcessingStep !== "idle"}
                                                placeholder={consultProcessingStep === "idle" ? "Ask about strategy, content ideas..." : "Consultant is working..."}
                                                className="flex-1 font-archivo bg-transparent border-none text-sm text-white placeholder:text-[#666] focus:outline-none focus:ring-0 resize-none h-[90px] min-h-[90px] max-h-[160px] [&::-webkit-scrollbar]:hidden py-2"
                                            />
                                            <button
                                                onClick={handleBrandChatSend}
                                                disabled={!brandChatInput.trim() || consultProcessingStep !== "idle"}
                                                className="p-2 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                                            >
                                                <ArrowUp className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                ) : activeSidebarTab === "curated" ? (
                                <div className="w-full h-full overflow-y-auto scroll-hidden">
                                    <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-8">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-1">
                                                <h2 className="text-2xl font-playfair font-medium text-white">Curated Aesthetics</h2>
                                                <p className="text-sm text-[#888] font-archivo">
                                                    Choose from a curated list of presets to generate brand imagery
                                                </p>
                                            </div>
                                        </div>

                                        {/* Grid */}
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 pb-20">
                                            {aesthetics.map((item, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        handleChoiceClick(item.title, 'aesthetic');
                                                        setActiveSidebarTab("images");
                                                    }}
                                                    className="group flex flex-col items-start text-left transition-all"
                                                >
                                                    <div className="w-full aspect-[4/3] relative flex items-center justify-center">
                                                        <div className="relative w-full h-full flex items-center justify-center">
                                                            {/* Back Card */}
                                                            <div className="absolute w-[90%] aspect-square rounded-xl overflow-hidden shadow-md transform -rotate-[5deg] transition-all duration-300 group-hover:-rotate-[5deg] group-hover:-translate-x-2 opacity-50">
                                                                <Image src={item.images[2]} alt="" fill className="object-cover" />
                                                            </div>

                                                            {/* Middle Card */}
                                                            <div className="absolute w-[90%] aspect-square rounded-xl overflow-hidden shadow-md transform rotate-0 transition-all duration-300 group-hover:-translate-y-2 z-10 opacity-80">
                                                                <Image src={item.images[1]} alt="" fill className="object-cover" />
                                                            </div>
                                                            
                                                            {/* Front Card */}
                                                            <div className="relative w-[90%] aspect-square rounded-2xl overflow-hidden shadow-md z-20 transform rotate-[5deg] transition-all duration-300 group-hover:rotate-[5deg] group-hover:translate-x-2">
                                                                <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
                                                            </div>

                                                            {/* Generate Button Overlay */}
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                                                                <div className="px-4 py-1.5 bg-white text-black rounded-lg cursor-pointer font-archivo text-[12px] font-semibold shadow-xl">
                                                                    Generate
                                                                </div>
                                                            </div>

                                                            {/* Label Pill */}
                                                            <div className="absolute flex text-center justify-center items-center self-center bottom-[-10px] left-1/2 -translate-x-1/2 px-4 py-2 bg-[#1a1a1a] rounded-full z-40">
                                                                <span className="text-white font-archivo text-[11px] font-medium tracking-tight whitespace-nowrap">
                                                                    {item.title}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                              ) : activeSidebarTab === "ad-library" ? (
                                <div className="w-full h-full overflow-y-auto scroll-hidden">
                                    <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-8">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-1">
                                                <h2 className="text-2xl font-playfair font-medium text-white">Ad Library</h2>
                                                <p className="text-sm text-[#888] font-archivo">
                                                    Browse ads from top brands and recreate them for your own. Click any ad to instantly set the prompt.
                                                </p>
                                            </div>
                                        </div>

                                        {!adLibraryData ? (
                                            <div className="flex items-center justify-center py-32">
                                                <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                                            </div>
                                        ) : (
                                            <div className="space-y-8">
                                                {/* Toolbar */}
                                                <div className="flex items-center flex-wrap w-full justify-start gap-4 mb-8">
                                                    {adLibraryData.mainCategories.map((cat) => (
                                                        <div key={cat} className="relative">
                                                            <button
                                                                onClick={() => {
                                                                    if (cat === "More") {
                                                                        setIsAdLibraryMoreOpen(!isAdLibraryMoreOpen);
                                                                    } else {
                                                                        setAdLibraryActiveCategory(cat);
                                                                        setIsAdLibraryMoreOpen(false);
                                                                    }
                                                                }}
                                                                className={`px-4 py-1.5 rounded-md text-sm font-archivo transition-colors flex items-center gap-1 ${
                                                                    adLibraryActiveCategory === cat || (cat === "More" && adLibraryData.moreCategories.includes(adLibraryActiveCategory))
                                                                        ? "bg-white/10 text-white"
                                                                        : "text-white/50 hover:text-white hover:bg-white/5"
                                                                }`}
                                                            >
                                                                {cat === "More" && adLibraryData.moreCategories.includes(adLibraryActiveCategory) ? adLibraryActiveCategory : cat}
                                                                {cat === "More" && <ChevronDown className="w-3.5 h-3.5 ml-0.5" />}
                                                            </button>

                                                            {cat === "More" && isAdLibraryMoreOpen && (
                                                                <>
                                                                    <div 
                                                                        className="fixed inset-0 z-40" 
                                                                        onClick={() => setIsAdLibraryMoreOpen(false)}
                                                                    />
                                                                    <div className="absolute top-full right-0 mt-2 w-42 bg-[#1a1a1a] rounded-lg shadow-[0_12px_30px_rgba(0,0,0,0.6)] border border-[#333] z-50 overflow-hidden py-1 px-1 flex flex-col max-h-[220px] overflow-y-auto scroll-hidden">
                                                                        {adLibraryData.moreCategories.map((moreCat) => (
                                                                            <button
                                                                                key={moreCat}
                                                                                onClick={() => {
                                                                                    setAdLibraryActiveCategory(moreCat);
                                                                                    setIsAdLibraryMoreOpen(false);
                                                                                }}
                                                                                className="w-full text-left px-4 py-1.5 text-sm font-archivo text-white/80 hover:bg-white/5 rounded-lg transition-colors"
                                                                            >
                                                                                {moreCat}
                                                                            </button>
                                                                        ))}
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Grid Content */}
                                                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3">
                                                    {adLibraryActiveCategory === "All" ? (
                                                        adLibraryMixedImages.map((img, index) => (
                                                            <div 
                                                                key={`all-${index}`}
                                                                onClick={() => {
                                                                    setInput(getAdLibraryPrompt(adLibraryData.categoriesData[img.category].label, img.category, brandData?.name));
                                                                    setSelectedImages([`/uploads/${img.category}/${img.name}`]);
                                                                    setIsVideoMode(false);
                                                                    setActiveSidebarTab("images");
                                                                }}
                                                                className="group relative rounded-lg overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm cursor-pointer"
                                                            >
                                                                <img 
                                                                    src={`/uploads/${img.category}/${img.name}`} 
                                                                    alt={`${img.category} Ad ${index}`} 
                                                                    className="w-full h-auto object-cover"
                                                                />
                                                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                                    <button className="px-4 py-1.5 rounded-lg cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                                                        Recreate
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        Object.entries(adLibraryData.categoriesData).map(([key, catInfo]) => (
                                                            adLibraryActiveCategory === catInfo.label && catInfo.images.map((imgName, index) => (
                                                                <div 
                                                                    key={`${key}-${index}`}
                                                                    onClick={() => {
                                                                        setInput(getAdLibraryPrompt(catInfo.label, key, brandData?.name));
                                                                        setSelectedImages([`/uploads/${key}/${imgName}`]);
                                                                        setIsVideoMode(false);
                                                                        setActiveSidebarTab("images");
                                                                    }}
                                                                    className="group relative rounded-lg overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm cursor-pointer"
                                                                >
                                                                    <img 
                                                                        src={`/uploads/${key}/${imgName}`} 
                                                                        alt={`${catInfo.label} Ad ${index}`} 
                                                                        className="w-full h-auto object-cover"
                                                                    />
                                                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                                        <button className="px-4 py-1.5 rounded-lg cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                                                            Recreate
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            ))
                                                        ))
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                              ) : activeSidebarTab === "skills" ? (
                                <div className="w-full max-w-5xl mx-auto p-4 md:pt-4 md:px-8 md:pb-8 space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="space-y-2">
                                            <h2 className="text-2xl font-playfair font-medium text-white">{skillTab === "video" ? "Video Skills" : "Image Skills"}</h2>
                                            <p className="text-sm text-[#888] font-archivo">
                                                {skillTab === "video" 
                                                    ? "Select a specialized creative director to guide your video generation." 
                                                    : "Select a unique artistic style to guide your image generation."
                                                }
                                            </p>
                                        </div>
                                        
                                        {/* Skill Type Toggle */}
                                        <div className="flex p-1 bg-[#121212] rounded-lg border border-white/10 w-fit">
                                            <button
                                                onClick={() => {
                                                    setSkillTab("video");
                                                    setIsEditingCustomSkill(false);
                                                }}
                                                className={`px-4 py-2 rounded-md text-xs font-archivo font-medium transition-all ${
                                                    skillTab === "video" 
                                                        ? "bg-[#C68E17] text-white" 
                                                        : "text-[#666] hover:text-white"
                                                }`}
                                            >
                                                Video Skills
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSkillTab("image");
                                                    setIsEditingCustomSkill(false);
                                                }}
                                                className={`px-4 py-2 rounded-md text-xs font-archivo font-medium transition-all ${
                                                    skillTab === "image" 
                                                        ? "bg-[#C68E17] text-white" 
                                                        : "text-[#666] hover:text-white"
                                                }`}
                                            >
                                                Image Skills
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {(skillTab === "video" ? PREDEFINED_SKILLS : IMAGE_SKILLS).map((skill) => {
                                            const isSelected = skillTab === "video" 
                                                ? selectedSkillId === skill.id 
                                                : selectedImageSkillId === skill.id;
                                            return (
                                                <div 
                                                    key={skill.id}
                                                    onClick={() => {
                                                        if (skillTab === "video") {
                                                            setSelectedSkillId(skill.id);
                                                        } else {
                                                            setSelectedImageSkillId(skill.id);
                                                        }
                                                        setIsEditingCustomSkill(false);
                                                        setSkillsError(null);
                                                    }}
                                                    className={`group relative rounded-lg border p-4 pl-5 cursor-pointer ${
                                                        isSelected 
                                                            ? "bg-[#C68E17]/5 border-[#C68E17]/40 ring-1 ring-[#C68E17]/0" 
                                                            : "border-white/5 hover:border-[#C68E17]/20 hover:bg-[#121212]"
                                                    }`}
                                                >
                                                    <div className="flex-1 min-w-0 pr-8">
                                                        <h3 className={`text-sm font-medium font-archivo mb-1 ${isSelected ? 'text-[#C68E17]' : 'text-white'}`}>
                                                            {skill.name}
                                                        </h3>
                                                        <p className="text-[12px] leading-relaxed text-[#666] group-hover:text-[#888] transition-colors">
                                                            {skill.description}
                                                        </p>
                                                    </div>
                                                    {isSelected && (
                                                        <div className="absolute top-5 right-5">
                                                            <div className="w-5 h-5 rounded-full bg-[#C68E17] flex items-center justify-center">
                                                                <Check className="w-3 h-3 text-black" strokeWidth={3} />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Custom Instructions */}
                                    <div className="space-y-4 pt-4">
                                        <div className="flex items-center justify-between border-t border-white/5 pt-8">
                                            <span className="text-[12px] font-bold text-[#444] uppercase">Custom {skillTab === "video" ? "Director" : "Artist"}</span>
                                        </div>
                                        
                                        {isEditingCustomSkill ? (
                                            <div className="space-y-4 rounded-xl p-0">
                                                <textarea
                                                    value={tempCustomSkillText}
                                                    onChange={(e) => setTempCustomSkillText(e.target.value)}
                                                    placeholder={skillTab === "video" 
                                                        ? "Example: Use extremely dark backgrounds with neon pink accents, slow cinematic pans, and deep shadows..."
                                                        : "Example: Use vibrant oil painting textures, golden hour lighting, and surreal double exposure effects..."
                                                    }
                                                    className="w-full h-30 font-archivo bg-[#121212] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder:text-[#444] focus:outline-none focus:border-[#C68E17]/50 focus:ring-1 focus:ring-[#C68E17]/20 resize-none"
                                                />
                                                <div className="flex justify-end gap-3 font-archivo">
                                                    <button
                                                        onClick={() => {
                                                            setIsEditingCustomSkill(false);
                                                            setTempCustomSkillText(skillTab === "video" ? customSkillInstructions : customImageSkillInstructions);
                                                        }}
                                                        className="px-5 py-2 border border-white/5 rounded-md text-sm text-[#666] hover:text-white hover:border-white/10"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            if (!tempCustomSkillText.trim()) {
                                                                setSkillsError("Please provide some instructions before saving.");
                                                                return;
                                                            }
                                                            if (skillTab === "video") {
                                                                setCustomSkillInstructions(tempCustomSkillText);
                                                                setSelectedSkillId("custom");
                                                            } else {
                                                                setCustomImageSkillInstructions(tempCustomSkillText);
                                                                setSelectedImageSkillId("custom");
                                                            }
                                                            setSkillsError(null);
                                                            setIsEditingCustomSkill(false);
                                                        }}
                                                        className="px-6 py-2 rounded-lg bg-[#C68E17] text-white font-archivo text-sm font-medium hover:bg-[#b07d14]"
                                                    >
                                                        Save Custom {skillTab === "video" ? "Director" : "Artist"}
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div
                                                onClick={() => {
                                                    setIsEditingCustomSkill(true);
                                                    setTempCustomSkillText(skillTab === "video" ? customSkillInstructions : customImageSkillInstructions);
                                                    if (skillTab === "video") setSelectedSkillId("custom");
                                                    else setSelectedImageSkillId("custom");
                                                }}
                                                className={`group relative rounded-xl border p-4 cursor-pointer flex items-center justify-between ${
                                                    (skillTab === "video" ? selectedSkillId : selectedImageSkillId) === "custom" 
                                                        ? "bg-[#C68E17]/5 border-[#C68E17]/50 ring-1 ring-[#C68E17]/20" 
                                                        : "border-white/5 hover:border-[#C68E17]/30 hover:bg-[#121212]"
                                                }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2.5 rounded-lg ${(skillTab === "video" ? selectedSkillId : selectedImageSkillId) === 'custom' ? 'bg-[#C68E17]/50 text-white' : 'bg-[#121212] text-[#666] group-hover:text-white transition-colors'}`}>
                                                        <Hand className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <h3 className={`text-sm font-medium font-archivo ${(skillTab === "video" ? selectedSkillId : selectedImageSkillId) === 'custom' ? 'text-[#C68E17]' : 'text-white'}`}>
                                                            Custom Expert Instructions
                                                        </h3>
                                                        <p className="text-[12px] text-[#666] mt-0.5 line-clamp-1 max-w-[400px]">
                                                            {(skillTab === "video" ? customSkillInstructions : customImageSkillInstructions) || "Define your unique creative vision..."}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    {(skillTab === "video" ? selectedSkillId : selectedImageSkillId) === 'custom' && (
                                                        <div className="w-5 h-5 rounded-full bg-[#C68E17] flex items-center justify-center">
                                                            <Check className="w-3 h-3 text-black" strokeWidth={3} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                     {skillsError && (
                                        <div className="duration-300">
                                            <p className="text-xs text-red-400/80 font-archivo bg-red-400/5 border border-red-400/10 p-3 rounded-lg text-center">
                                                {skillsError}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ) : isVideoMode ? (
                                <div className="w-full max-w-7xl mx-auto">
                                    {videos.length === 0 && !isThinking ? (
                                        <div className="flex flex-col items-center justify-center py-12 w-full">
                                            <div className="mb-6 opacity-20">
                                                <Video className="w-20 h-20 mx-auto" />
                                            </div>
                                            <p className="font-archivo text-base text-[#555]">Your video gallery is empty</p>
                                            <p className="text-xs text-[#444] mt-2 max-w-xs mx-auto text-center">Switch to Video Mode in the chat and describe a scene to start creating.</p>
                                        </div>
                                    ) : (
                                        <div className="columns-1 sm:columns-2 gap-3 space-y-3">
                                            {/* Currently streaming video (only for NEW generations) */}
                                            {isThinking && !editingVideo && (
                                                thinkingStage === "thinking" ? (
                                                    <GridLoadingArea dimension={selectedDimension} />
                                                ) : (
                                                    <div className={`w-full break-inside-avoid mb-6 ${selectedDimension.includes("9:16") ? 'aspect-[9/16]' : selectedDimension.includes("1:1") ? 'aspect-square' : 'aspect-video'}`}>
                                                        <VideoPreview 
                                                            code={videoCode || ""} 
                                                            isGenerating={true}
                                                            width={
                                                                selectedDimension.includes("(9:16)") ? 1080 : 
                                                                selectedDimension.includes("(1:1)") ? 1080 : 1920
                                                            }
                                                            height={
                                                                selectedDimension.includes("(9:16)") ? 1920 : 
                                                                selectedDimension.includes("(1:1)") ? 1080 : 1080
                                                            }
                                                            duration={selectedDuration}
                                                        />
                                                    </div>
                                                )
                                            )}
                                            
                                            {/* Video History Grid */}
                                            {(() => {
                                                let lastMonthLabel = '';
                                                return videos.map((vid) => {
                                                    const date = vid.created_at ? new Date(vid.created_at) : new Date();
                                                    const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                    const showHeader = monthLabel !== lastMonthLabel;
                                                    if (showHeader) lastMonthLabel = monthLabel;
                                                    const vidDim = vid.dimensions || 'Widescreen (16:9)';
                                                    return (
                                                        <React.Fragment key={vid.id}>
                                                            {showHeader && (
                                                                <div className="w-full pb-1" style={{ columnSpan: 'all' } as any}>
                                                                    <div className="flex items-center">
                                                                        <h3 className="font-archivo text-sm font-semibold text-[#888]">{monthLabel}</h3>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className={`w-full group relative rounded-lg overflow-hidden break-inside-avoid mb-6 ${vidDim.includes("9:16") ? 'aspect-[9/16]' : vidDim.includes("1:1") ? 'aspect-square' : 'aspect-video'}`}>
                                                                <VideoPreview 
                                                                    code={(isThinking && editingVideo?.id === vid.id) ? (videoCode || vid.code) : vid.code} 
                                                                    isGenerating={isThinking && editingVideo?.id === vid.id}
                                                                    width={
                                                                        vidDim.includes("(9:16)") ? 1080 : 
                                                                        vidDim.includes("(1:1)") ? 1080 : 1920
                                                                    }
                                                                    height={
                                                                        vidDim.includes("(9:16)") ? 1920 : 
                                                                        vidDim.includes("(1:1)") ? 1080 : 1080
                                                                    }
                                                                    duration={(isThinking && editingVideo?.id === vid.id) ? selectedDuration : (vid.duration || 300)}
                                                                    assets={{
                                                                        logoUrl: brandData?.logo_url,
                                                                        userImages: vid.assets || []
                                                                    }}
                                                                />
                                                                <div className="absolute top-2 left-2 max-w-[calc(100%-160px)] w-fit bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 truncate">
                                                                    {vid.prompt}
                                                                </div>
                                                                
                                                                <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                                                                    <div className="relative group/tooltip">
                                                                        <button 
                                                                            onClick={() => {
                                                                                navigator.clipboard.writeText(vid.prompt);
                                                                                setCopiedPromptId(vid.id);
                                                                                setTimeout(() => setCopiedPromptId(null), 2000);
                                                                            }}
                                                                            className="p-1.5 bg-[#555] hover:bg-[#666] rounded-md text-white transition-colors"
                                                                        >
                                                                            {copiedPromptId === vid.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                            {copiedPromptId === vid.id ? 'Copied' : 'Copy Prompt'}
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => handleDownloadMP4(vid)}
                                                                            disabled={isRenderingVideoId === vid.id}
                                                                            className={`${isRenderingVideoId === vid.id ? 'bg-blue-500/50 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'} text-white p-1.5 rounded-md transition-colors`}
                                                                        >
                                                                            {isRenderingVideoId === vid.id ? (
                                                                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                                            ) : (
                                                                                <Download className="w-3.5 h-3.5" />
                                                                            )}
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50 capitalize">
                                                                            {isRenderingVideoId === vid.id ? (renderingStep || 'Rendering...') : 'download MP4'}
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => {
                                                                                setEditingVideo(vid);
                                                                                setSelectedDuration(vid.duration || 300);
                                                                                setInput(vid.prompt);
                                                                            }}
                                                                            disabled={isRenderingVideoId === vid.id}
                                                                            className={`${isRenderingVideoId === vid.id ? 'bg-[#C68E17]/50 cursor-not-allowed' : 'bg-[#C68E17] hover:bg-[#b07d14]'} text-white p-1.5 rounded-md transition-all`}
                                                                        >
                                                                            <Sparkles className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50 capitalize">
                                                                            refine video
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => {
                                                                                setVideoToDelete(vid.id);
                                                                                setIsDeleteVideoModalOpen(true);
                                                                            }}
                                                                            disabled={isRenderingVideoId === vid.id}
                                                                            className={`${isRenderingVideoId === vid.id ? 'bg-red-500/50 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'} text-white p-1.5 rounded-md transition-colors`}
                                                                        >
                                                                            <Trash2 className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50 capitalize tracking-wider">
                                                                            delete
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </React.Fragment>
                                                    );
                                                });
                                            })()}
                                        </div>
                                    )}
                                    {(videos.length > 0 || isThinking) && (
                                        <div className="h-[150px] w-full" aria-hidden="true" />
                                    )}
                                </div>
                            ) : (
                                <div className="w-full max-w-7xl mx-auto">
                                    {(images.length > 0 || isGenerating) ? (
                                         <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                                             {isGenerating && (
                                                 <GridLoadingArea dimension={selectedDimension} />
                                             )}
                                             {(() => {
                                                 let lastMonthLabel = '';
                                                 return images.map((img) => {
                                                     const date = img.created_at ? new Date(img.created_at) : new Date();
                                                     const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                     const showHeader = monthLabel !== lastMonthLabel;
                                                     if (showHeader) lastMonthLabel = monthLabel;
                                                     
                                                     return (
                                                         <React.Fragment key={img.id}>
                                                             {showHeader && (
                                                                 <div className="w-full pb-1" style={{ columnSpan: 'all' } as any}>
                                                                     <div className="flex items-center">
                                                                         <h3 className="font-archivo text-sm font-semibold text-[#888]">{monthLabel}</h3>
                                                                     </div>
                                                                 </div>
                                                             )}
                                                             <div className={`break-inside-avoid group relative rounded-lg bg-[#111] transition-all duration-300 mb-4 border-none ${activeResizeId === img.id ? 'overflow-visible z-[60]' : 'overflow-hidden'}`}>
                                                                 <img 
                                                                     src={img.url} 
                                                                     alt={img.prompt} 
                                                                     onLoad={() => handleImageLoad(img.id)}
                                                                     className="w-full h-auto object-cover transition-transform duration-500" 
                                                                 />
                                                                 
                                                                 {(regeneratingImages.includes(img.id) || resizingImages.includes(img.id)) && (
                                                                     <GridLoadingArea dimension={img.dimensions || selectedDimension} isOverlay={true} />
                                                                 )}
                                                                 
                                                                 {/* Top Prompt Info */}
                                                                 <div className="absolute top-2 left-2 max-w-[calc(100%-160px)] w-fit bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-md text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 truncate">
                                                                     {img.prompt}
                                                                 </div>

                                                                 {/* Top Right Quality Show */}
                                                                 <div className="absolute top-2 right-2 px-2 py-1.5 bg-black/60 backdrop-blur-md rounded-md border border-white/10 text-[9px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest pointer-events-none">
                                                                     {img.quality === 'high' ? '4K' : '2K'}
                                                                 </div>

                                                                 {/* Bottom Right Actions */}
                                                                 <div className="absolute bottom-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                                                                     <div className="relative group/tooltip">
                                                                         <button 
                                                                             onClick={() => {
                                                                                 navigator.clipboard.writeText(img.prompt);
                                                                                 setCopiedPromptId(img.id);
                                                                                 setTimeout(() => setCopiedPromptId(null), 2000);
                                                                             }}
                                                                             className="p-1.5 bg-[#555] hover:bg-[#666] rounded-md text-white transition-colors"
                                                                         >
                                                                             {copiedPromptId === img.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                                                         </button>
                                                                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                             {copiedPromptId === img.id ? 'Copied' : 'Copy Prompt'}
                                                                         </div>
                                                                     </div>

                                                                     <div className="relative">
                                                                         <div className="relative group/tooltip">
                                                                             <button 
                                                                                 onClick={() => setActiveResizeId(activeResizeId === img.id ? null : img.id)}
                                                                                 className="p-1.5 rounded-md text-white transition-colors bg-pink-500 hover:bg-pink-600"
                                                                             >
                                                                                 <ImageUpscale className="w-3.5 h-3.5" />
                                                                             </button>
                                                                             {!activeResizeId && (
                                                                                 <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                                     Resize
                                                                                 </div>
                                                                             )}
                                                                         </div>
                                                                     </div>

                                                                     <div className="relative group/tooltip">
                                                                         <button 
                                                                             onClick={() => setSelectedImageForExpand(img.url)}
                                                                             className="p-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-md text-white transition-colors"
                                                                         >
                                                                             <Expand className="w-3.5 h-3.5" />
                                                                         </button>
                                                                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                             Expand
                                                                         </div>
                                                                     </div>

                                                                     <div className="relative group/tooltip">
                                                                         <button 
                                                                             onClick={() => handleRegenerateImage(img)}
                                                                             className="p-1.5 bg-indigo-500 hover:bg-indigo-600 rounded-md text-white transition-colors"
                                                                             disabled={regeneratingImages.includes(img.id)}
                                                                         >
                                                                             <RefreshCw className={`w-3.5 h-3.5 ${regeneratingImages.includes(img.id) ? 'animate-spin' : ''}`} />
                                                                         </button>
                                                                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                             Regenerate
                                                                         </div>
                                                                     </div>

                                                                     <div className="relative group/tooltip">
                                                                         <button 
                                                                             onClick={() => {
                                                                                 setEditingImage(img);
                                                                                 setSelectedImages([img.url]);
                                                                                 setInput(img.prompt);
                                                                             }}
                                                                             className="p-1.5 bg-[#C68E17] hover:bg-[#b07d14] rounded-md text-white transition-colors"
                                                                         >
                                                                             <SquarePen className="w-3.5 h-3.5" />
                                                                         </button>
                                                                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                             Edit
                                                                         </div>
                                                                     </div>

                                                                     <div className="relative" ref={activeDownloadDropdown === img.id ? downloadDropdownRef : null}>
                                                                         <div className="relative group/tooltip">
                                                                             <button 
                                                                                 onClick={() => setActiveDownloadDropdown(activeDownloadDropdown === img.id ? null : img.id)}
                                                                                 className={`p-1.5 rounded-md text-white transition-colors ${activeDownloadDropdown === img.id ? 'bg-blue-600' : 'bg-blue-500 hover:bg-blue-600'}`}
                                                                             >
                                                                                 <Download className="w-3.5 h-3.5" />
                                                                             </button>
                                                                             {!activeDownloadDropdown && (
                                                                                 <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                                     Download
                                                                                 </div>
                                                                             )}
                                                                         </div>
                                                                         
                                                                         {activeDownloadDropdown === img.id && (
                                                                             <div className="absolute bottom-full right-0 mb-2 w-28 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)] z-[60] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-bottom-right">
                                                                                 <div className="py-1 px-1">
                                                                                     <button
                                                                                         onClick={() => handleDownloadImage(img.url, 'png', img.id)}
                                                                                         className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-[#ccc] hover:bg-[#1a1a1a] hover:text-[#C68E17] transition-colors"
                                                                                     >
                                                                                         Download PNG
                                                                                     </button>
                                                                                     <button
                                                                                         onClick={() => handleDownloadImage(img.url, 'jpg', img.id)}
                                                                                         className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-[#ccc] hover:bg-[#1a1a1a] hover:text-[#C68E17] transition-colors"
                                                                                     >
                                                                                         Download JPG
                                                                                     </button>
                                                                                     <button
                                                                                         onClick={() => handleDownloadImage(img.url, 'svg', img.id)}
                                                                                         disabled={isVectorizing.includes(img.id)}
                                                                                         className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-[#ccc] hover:bg-[#1a1a1a] hover:text-[#C68E17] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                                                     >
                                                                                         {isVectorizing.includes(img.id) ? (
                                                                                             <div className="flex items-center gap-1.5">
                                                                                                 <Loader2 className="w-3 h-3 animate-spin" />
                                                                                                 <span>{vectorizingStages[img.id] || 'Vectorizing...'}</span>
                                                                                             </div>
                                                                                         ) : 'Download SVG'}
                                                                                     </button>
                                                                                 </div>
                                                                             </div>
                                                                         )}
                                                                     </div>

                                                                     <div className="relative group/tooltip">
                                                                         <button 
                                                                             onClick={async () => {
                                                                                 setImages(prev => prev.filter(i => i.id !== img.id));
                                                                                 await supabaseClient.from('brand_images').delete().eq('id', img.id);
                                                                             }}
                                                                             className="p-1.5 bg-red-500 hover:bg-red-600 rounded-md text-white transition-colors"
                                                                         >
                                                                             <Trash2 className="w-3.5 h-3.5" />
                                                                         </button>
                                                                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl z-50">
                                                                             Delete
                                                                         </div>
                                                                     </div>
                                                                 </div>

                                                                 {activeResizeId === img.id && (
                                                                     <ResizeModal 
                                                                         isOpen={true}
                                                                         onClose={() => setActiveResizeId(null)}
                                                                         onResize={(ratio) => handleGenerativeResize(img, ratio)}
                                                                         imageUrl={img.url}
                                                                         currentRatio={getAspectRatioFromDimensions(img.dimensions || selectedDimension)}
                                                                     />
                                                                 )}
                                                             </div>
                                                         </React.Fragment>
                                                     );
                                                 });
                                             })()}
                                         </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-12">
                                            <div className="mb-6 opacity-20">
                                                <ImageIconSub className="w-20 h-20 mx-auto" />
                                            </div>
                                            <p className="font-archivo text-base text-[#555]">Your image gallery is empty</p>
                                            <p className="text-xs text-[#444] mt-2 max-w-xs mx-auto text-center">Submit a prompt to generate high-quality on-brand assets.</p>
                                        </div>
                                    )}
                                    {(images.length > 0 || isGenerating) && (
                                        <div className="h-[250px]" aria-hidden="true" />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ) : null}

                {/* Floating Input Area */}
                {!isNewWorkspace && !isExtracting && (
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-0 z-50">
                        <div className="bg-[#0f0f0f] backdrop-blur-xl border border-[#444] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-3">
                            <form onSubmit={handleSubmit} className="space-y-2">
                                {editingVideo && (
                                    <div className="flex items-center justify-between px-1 pb-1">
                                        <div className="flex items-center gap-2 text-[#C68E17]">
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span className="text-[11px] font-archivo font-medium">Refining Video</span>
                                        </div>
                                        <button 
                                            type="button"
                                            onClick={() => {
                                                setEditingVideo(null);
                                                setInput("");
                                            }}
                                            className="text-[10px] text-[#888] hover:text-white transition-colors flex items-center gap-1"
                                        >
                                            <X className="w-3 h-3" />
                                            <span>Cancel</span>
                                        </button>
                                    </div>
                                )}
                                {editingImage && (
                                    <div className="flex items-center justify-between px-1 pb-1">
                                        <div className="flex items-center gap-2 text-[#C68E17]">
                                            <SquarePen className="w-3.5 h-3.5" strokeWidth={2.5} />
                                            <span className="text-[11px] font-archivo font-medium">Refining Image</span>
                                        </div>
                                        <button 
                                            type="button"
                                            onClick={() => {
                                                setEditingImage(null);
                                                setSelectedImages([]);
                                                setInput("");
                                            }}
                                            className="text-[10px] text-[#888] hover:text-white transition-colors flex items-center gap-1"
                                        >
                                            <X className="w-3 h-3" />
                                            <span>Cancel</span>
                                        </button>
                                    </div>
                                )}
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
                                        placeholder={isVideoMode ? (editingVideo ? "Describe changes to this video..." : "Describe your video scene...") : "Posters, merch, designs, anything..."}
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
                                                multiple
                                                className="hidden"
                                            />
                                            <div className="flex items-center gap-1">
                                                {selectedImages.map((img, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="relative w-9 h-9 rounded-lg border border-[#C68E17]/20 group/img flex-shrink-0"
                                                        onMouseEnter={() => {
                                                            hoverTimeoutRef.current = setTimeout(() => {
                                                                setLongHoveredImage(img);
                                                            }, 600);
                                                        }}
                                                        onMouseLeave={() => {
                                                            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                                                            setLongHoveredImage(null);
                                                        }}
                                                    >
                                                        <div className="w-full h-full rounded-lg overflow-hidden">
                                                            <img
                                                                src={img}
                                                                alt={`Upload preview ${idx}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>

                                                        {/* Individual Preview Popover */}
                                                        {longHoveredImage === img && (
                                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-[100] pointer-events-none animate-in fade-in zoom-in slide-in-from-bottom-2 duration-200">
                                                                <div className="w-fit min-w-[100px] max-w-fit bg-[#0a0a0a] border border-[#333] rounded-md overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                                                                    <img
                                                                        src={img}
                                                                        alt="Preview"
                                                                        className="w-auto h-auto object-contain max-h-48"
                                                                    />
                                                                    <div className="bg-[#111] px-2 py-1 border-t border-[#222] flex items-center justify-center gap-1.5">
                                                                        {recreateImages.includes(img) ? (
                                                                            <span className="text-[9px] text-[#C68E17] font-semibold uppercase tracking-wider">Recreate</span>
                                                                        ) : img.startsWith('data:') ? (
                                                                            <span className="text-[9px] text-[#888] font-semibold uppercase tracking-wider">Asset Preview</span>
                                                                        ) : (
                                                                            <span className="text-[9px] text-[#4facfe] font-bold uppercase tracking-wider">Edit</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                {/* Triangle Arrow */}
                                                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0a0a0a] border-r border-b border-[#333] rotate-45"></div>
                                                            </div>
                                                        )}

                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setSelectedImages((prev) => prev.filter((_, i) => i !== idx));
                                                                setLongHoveredImage(null);
                                                            }}
                                                            className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity z-10 rounded-lg"
                                                        >
                                                            <Trash2 className="w-4 h-4 text-white" />
                                                        </button>
                                                    </div>
                                                ))}

                                                {selectedImages.length < 3 && (
                                                    <div className="relative group" id="walkthrough-add-assets">
                                                        <button
                                                            type="button"
                                                            onClick={() => fileInputRef.current?.click()}
                                                            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] border border-dashed border-[#333] transition-colors text-[#888] hover:text-white"
                                                            aria-label="Add Assets"
                                                        >
                                                            <Plus className="w-4 h-4" strokeWidth={2} />
                                                        </button>
                                                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                            Add Assets
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-ideas">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab(activeSidebarTab === "ideas" ? "images" : "ideas")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "ideas" ? 'bg-[#1a1a1a] text-[#C68E17]' : 'hover:bg-[#1a1a1a] text-[#888] hover:text-white'}`}
                                                aria-label="Ideas"
                                            >
                                                <Lightbulb className="w-4 h-4" strokeWidth={2} fill={activeSidebarTab === "ideas" ? "currentColor" : "none"} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Ideas
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-curated">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab("curated")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "curated" ? 'bg-[#1a1a1a] text-[#C68E17]' : 'hover:bg-[#1a1a1a] text-[#888] hover:text-white'}`}
                                                aria-label="Star"
                                            >
                                                <Star className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Curated Aesthetics
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-ad-library">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab("ad-library")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "ad-library" ? 'bg-[#1a1a1a] text-[#C68E17]' : 'hover:bg-[#1a1a1a] text-[#888] hover:text-white'}`}
                                                aria-label="Ad Library"
                                            >
                                                <LayoutTemplate className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Ad Library
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-skills">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab("skills")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "skills" ? 'bg-[#1a1a1a] text-[#C68E17]' : 'hover:bg-[#1a1a1a] text-[#888] hover:text-white'}`}
                                                aria-label="AI Skills"
                                            >
                                                <Wand2 className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-[#0a0a0a] border border-[#333] text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                                                Skills
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {isVideoMode && (
                                            <div className="relative" ref={durationRef}>
                                                <button
                                                    type="button"
                                                    onClick={() => setDurationOpen((prev) => !prev)}
                                                    className="font-archivo text-xs text-[#aaa] px-3 py-2 hover:bg-[#1a1a1a] rounded-lg transition-colors flex items-center gap-1.5"
                                                    aria-haspopup="listbox"
                                                    aria-expanded={durationOpen}
                                                >
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span>{selectedDuration >= 1800 ? `${selectedDuration / 1800}m` : `${selectedDuration / 30}s`}</span>
                                                    <ChevronDown className={`w-3 h-3 transition-transform ${durationOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {durationOpen && (
                                                    <div className="absolute bottom-full left-0 mb-2 w-48 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)] z-50">
                                                        <div className="py-1 px-1">
                                                            {[
                                                                { label: "5s", value: 150, credits: "1 credit" },
                                                                { label: "10s", value: 300, credits: "1 credit" },
                                                                { label: "30s", value: 900, credits: "2 credits", plan: "Starter" },
                                                                { label: "1m", value: 1800, credits: "3 credits", plan: "Plus" },
                                                            ].map((item) => (
                                                                <button
                                                                    key={item.value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        if (item.plan) {
                                                                            const currentLevel = getPlanLevel(currentPlanId);
                                                                            const requiredLevel = PLAN_LEVELS[item.plan.toLowerCase()] || 0;
                                                                            if (currentLevel < requiredLevel) {
                                                                                setIsPricingOpen(true);
                                                                                return;
                                                                            }
                                                                        }
                                                                        setSelectedDuration(item.value);
                                                                        setDurationOpen(false);
                                                                    }}
                                                                    className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${selectedDuration === item.value ? "text-[#C68E17]" : "text-[#ccc]"
                                                                        }`}
                                                                    role="option"
                                                                    aria-selected={selectedDuration === item.value}
                                                                >
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="font-medium">{item.label}</span>
                                                                        {item.plan && (
                                                                            <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-tight">
                                                                                {item.plan}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <span className="text-[11px] text-[#666]">{item.credits}</span>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        {/* Video Mode Toggle */}
                                        <button
                                            id="walkthrough-video-mode"
                                            type="button"
                                            onClick={() => {
                                                if (currentPlanId === 'free') {
                                                    setIsPricingOpen(true);
                                                    return;
                                                }
                                                const nextMode = !isVideoMode;
                                                setIsVideoMode(nextMode);
                                                if (nextMode) {
                                                    const videoOptions = ["Widescreen (16:9)", "Mobile (9:16)", "Square (1:1)"];
                                                    if (!videoOptions.includes(selectedDimension)) {
                                                        setSelectedDimension("Widescreen (16:9)");
                                                    }
                                                }
                                            }}
                                            className={`font-archivo text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 relative ${isVideoMode ? "text-[#C68E17] bg-[#1a1a1a]" : "text-[#aaa] hover:bg-[#1a1a1a]"}`}
                                        >
                                            <Video className="w-3.5 h-3.5" />
                                            <span>Video Mode</span>
                                            {currentPlanId === 'free' && (
                                                <div className="absolute -top-1 -right-1">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-3.5 h-3.5">
                                                        <path fill="white" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/>
                                                    </svg>
                                                </div>
                                            )}
                                        </button>

                                        {/* Resolution Selector */}
                                        {!isVideoMode && (
                                            <div className="relative" ref={resolutionRef} id="walkthrough-quality">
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
                                                                        if (item.plus) {
                                                                            const currentLevel = getPlanLevel(currentPlanId);
                                                                            if (currentLevel < 1) {
                                                                                setIsPricingOpen(true);
                                                                                return;
                                                                            }
                                                                        }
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
                                                                            <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-tight">
                                                                                Starter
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
                                        )}

                                        {/* Dimension Selector */}
                                        <div className="relative" ref={dimensionRef} id="walkthrough-dimensions">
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
                                                <div className="absolute bottom-full right-0 mb-2 w-56 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
                                                    <div className="max-h-72 overflow-y-auto scroll-hidden py-1 px-1">
                                                        {isVideoMode ? (
                                                            [
                                                                { label: "Widescreen (16:9)", credits: "1 credit" },
                                                                { label: "Mobile (9:16)", credits: "1 credit" },
                                                                { label: "Square (1:1)", credits: "1 credit" },
                                                            ].map((item) => (
                                                                <button
                                                                    key={item.label}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setSelectedDimension(item.label);
                                                                        setDimensionOpen(false);
                                                                    }}
                                                                    className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${selectedDimension === item.label ? "text-[#C68E17]" : "text-[#ccc]"
                                                                        }`}
                                                                    role="option"
                                                                    aria-selected={selectedDimension === item.label}
                                                                >
                                                                    <span className="font-medium">{item.label}</span>
                                                                    <span className="text-[11px] text-[#666]">{item.credits}</span>
                                                                </button>
                                                            ))
                                                        ) : (
                                                            [
                                                                { label: "Square (1:1)", credits: "1 credit" },
                                                                { label: "Portrait (2:3)", credits: "1 credit" },
                                                                { label: "Portrait (3:4)", credits: "1 credit" },
                                                                { label: "Social (4:5)", credits: "2 credits" },
                                                                { label: "Mobile (9:16)", credits: "1 credit" },
                                                                { label: "Landscape (3:2)", credits: "1 credit" },
                                                                { label: "Landscape (4:3)", credits: "1 credit" },
                                                                { label: "Classic (5:4)", credits: "2 credits" },
                                                                { label: "Widescreen (16:9)", credits: "1 credits" },
                                                                { label: "Cinematic (21:9)", credits: "2 credits" },
                                                                { label: "Auto (AI decides)", credits: "1-2 credits" },
                                                            ].map((item) => (
                                                                <button
                                                                    key={item.label}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setSelectedDimension(item.label);
                                                                        setDimensionOpen(false);
                                                                    }}
                                                                    className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${selectedDimension === item.label ? "text-[#C68E17]" : "text-[#ccc]"
                                                                        }`}
                                                                    role="option"
                                                                    aria-selected={selectedDimension === item.label}
                                                                >
                                                                    <span className="font-medium">{item.label}</span>
                                                                    <span className="text-[11px] text-[#666]">{item.credits}</span>
                                                                </button>
                                                            ))
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            type="submit"
                                            className="bg-[#C68E17] hover:bg-[#b07d14] text-white p-2 rounded-lg transition-all shadow-[0_4px_15_rgba(198,142,23,0.3)] group"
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
                {
                    isExtracting && (
                        <div className="fixed inset-0 z-50 bg-black">
                            <ExtractingAssets
                                extractionUrl={extractionUrl}
                                onDataReady={handleDataReady}
                                onComplete={handleExtractionComplete}
                            />
                        </div>
                    )
                }

                <NewUserCreateNew
                    id="new-user-onboarding"
                    open={isPersonalEmpty && !isExtracting}
                    onConfirm={(url) => {
                        setExtractionUrl(url);
                        setIsExtracting(true);
                    }}
                />

            <AccountSettingsModal
                id={accountModalId}
                open={isAccountOpen}
                onClose={() => setIsAccountOpen(false)}
                userName={userName}
                userEmail={userEmail}
            />

            <UsageModal
                isOpen={isUsageOpen}
                onClose={() => setIsUsageOpen(false)}
                credits={credits}
                maxCredits={maxCredits}
                assetsCount={images.length + videos.length}
                maxAssets={maxAssets}
                resetDate={resetDate}
                teamId={activeTeamId || null}
                isAdmin={isAdmin}
            />

            <FeedbackModal
                isOpen={isFeedbackOpen}
                onClose={() => setIsFeedbackOpen(false)}
                userId={userId}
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





            <DeleteWorkspaceModal
                id={deleteModalId}
                open={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteWorkspace}
            />

            <MoveToTeamModal
                open={!!moveTeamBrandId}
                onClose={() => setMoveTeamBrandId(null)}
                brandId={moveTeamBrandId}
                userTeams={userTeams}
                onSuccess={() => {
                    if (userId) void fetchAllWorkspaces(userId, activeTeamId);
                    router.push(activeTeamId ? `/team/${activeTeamId}` : `/brand`);
                }}
            />

            <MoveToPersonalModal
                open={!!movePersonalBrandId}
                onClose={() => setMovePersonalBrandId(null)}
                brandId={movePersonalBrandId}
                onSuccess={() => {
                    if (userId) void fetchAllWorkspaces(userId, activeTeamId);
                    router.push(activeTeamId ? `/team/${activeTeamId}` : `/brand`);
                }}
            />

            <PricingModal
                id={pricingModalId}
                open={isPricingOpen}
                onClose={() => setIsPricingOpen(false)}
                currentPlanId={currentPlanId}
            />

            <DeleteVideoModal
                id="delete-video-modal"
                open={isDeleteVideoModalOpen}
                onClose={() => setIsDeleteVideoModalOpen(false)}
                onConfirm={async () => {
                    if (videoToDelete) {
                        const vidId = videoToDelete;
                        setVideos(prev => prev.filter(v => v.id !== vidId));
                        if (vidId.length > 20) { // check if it's a UUID
                            await supabaseClient.from('brand_videos').delete().eq('id', vidId);
                        }
                        setVideoToDelete(null);
                    }
                }}
            />

            <ConsultSidePanel
                open={isConsultOpen}
                onClose={() => setIsConsultOpen(false)}
                brandData={brandData}
                workspaceUrl={selectedWorkspace?.url}
                onCreditUpdate={() => userId && fetchCredits(userId)}
                teamId={activeTeamId || null}
            />

            {
                showWalkthrough && (
                    <Walkthrough
                        onClose={() => {
                            setShowWalkthrough(false);
                            localStorage.setItem("ore_walkthrough_seen", "true");
                            // Optionally clear the query param without refreshing
                            router.replace(activeTeamId ? `/team/${activeTeamId}/brand/${id}` : `/brand/${id}`);
                        }}
                    />
                )
            }

            {/* Image Expansion Modal */}
            <div
                className={`fixed inset-0 z-[200] flex items-center justify-center p-6 transition-all duration-300 ${selectedImageForExpand
                    ? "pointer-events-auto opacity-100 backdrop-blur-xl animate-in fade-in"
                    : "pointer-events-none opacity-0"
                    } bg-black/90`}
                onClick={() => setSelectedImageForExpand(null)}
            >
                <div
                    className={`relative max-w-full max-h-full transform transition-all duration-300 flex items-center justify-center ${selectedImageForExpand ? "scale-100 translate-y-0 animate-in fade-in zoom-in-95 duration-200" : "scale-95 translate-y-4"
                        }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {selectedImageForExpand && (
                        <div className="relative p-[6px] bg-[#1a1a1a] rounded-lg border border-[#333] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                            <img
                                src={selectedImageForExpand}
                                alt="Expanded asset"
                                className="w-auto h-auto max-h-[85vh] max-w-[90vw] object-contain rounded-[4px] shadow-2xl"
                            />
                            <button
                                onClick={() => setSelectedImageForExpand(null)}
                                className="absolute top-4 right-4 p-1.5 bg-black/50 hover:bg-black/80 rounded-full text-white backdrop-blur-md transition-all border border-white/10 group"
                            >
                                <X className="w-3.5 h-3.5 transition-transform" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <InviteTeamModal 
                id={inviteTeamModalId}
                open={isInviteTeamOpen}
                onClose={() => setIsInviteTeamOpen(false)}
            />

            <ManageTeamModal
                open={isManageTeamOpen}
                onClose={() => setIsManageTeamOpen(false)}
                teamId={activeTeamId || ""}
                teamName={userTeams.find(t => t.id === activeTeamId)?.name || "Team Workspace"}
                currentUserId={userId || ""}
            />

            <BillingModal 
                id={billingModalId}
                open={isBillingOpen}
                onClose={() => setIsBillingOpen(false)}
                subscription={fullSubscription}
            />
            <TeamSettingsModal
                open={isTeamSettingsOpen}
                onClose={() => setIsTeamSettingsOpen(false)}
                teamId={activeTeamId}
                initialName={userTeams.find(t => t.id === activeTeamId)?.name || "Team Workspace"}
                onUpdate={(newName) => {
                    setUserTeams(prev => prev.map(t => t.id === activeTeamId ? { ...t, name: newName } : t));
                }}
            />
            {/* Workspace Transition Overlay */}
            {isSwitching && !isTeamEmpty && (
                <div className="fixed inset-0 z-[999] bg-[#000] flex flex-col items-center justify-center animate-in fade-in duration-500">
                    <div className="animate-pulse">
                        <Image
                            src="/icon.webp"
                            alt="Ore loader"
                            width={44}
                            height={44}
                        />
                    </div>
                </div>
            )}
        </div>
    </div>
);
}

function Smartphone({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
            <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
    );
}

function FolderIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
        </svg>
    );
}

function TagIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
            <line x1="7" y1="7" x2="7.01" y2="7"></line>
        </svg>
    );
}

function TicketIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
            <path d="M13 5v2"></path>
            <path d="M13 17v2"></path>
            <path d="M13 11v2"></path>
        </svg>
    );
}

function Sparkles({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
            <path d="M5 3v4"></path>
            <path d="M19 17v4"></path>
            <path d="M3 5h4"></path>
            <path d="M17 19h4"></path>
        </svg>
    );
}


function CalendarIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
    );
}

function StarIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
    );
}

function UserPlusIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <line x1="19" y1="8" x2="19" y2="14"></line>
            <line x1="22" y1="11" x2="16" y2="11"></line>
        </svg>
    );
}

function ClockIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
    );
}

function GiftIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <polyline points="20 12 20 22 4 22 4 12"></polyline>
            <rect x="2" y="7" width="20" height="5"></rect>
            <line x1="12" y1="22" x2="12" y2="7"></line>
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
        </svg>
    );
}

function ImageIconSub({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
    );
}

function MicIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" y1="19" x2="12" y2="23"></line>
            <line x1="8" y1="23" x2="16" y2="23"></line>
        </svg>
    );
}

function QuoteIconSub({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 13.1046 13.1216 14 12.017 14H11.017C10.4647 14 10.017 13.5523 10.017 13V9C10.017 6.79086 11.8079 5 14.017 5H19.017C21.2261 5 23.017 6.79086 23.017 9V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H2.017C1.46472 8 1.017 8.44772 1.017 9V12C1.017 13.1046 0.12157 14 -0.98243 14H-1.98243C-2.53472 14 -2.98243 13.5523 -2.98243 13V9C-2.98243 6.79086 -1.19157 5 1.017 5H6.017C8.22614 5 10.017 6.79086 10.017 9V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z" />
        </svg>
    );
}

function UsersIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
    );
}

function SparkleIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
        </svg>
    );
}

function CheckCircleIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
    );
}

function ScaleIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
            <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
            <path d="M7 21h10"></path>
            <path d="M12 3v18"></path>
            <path d="M3 7h18"></path>
        </svg>
    );
}

function TrendingUpIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
    );
}

function HeartIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
    );
}

function ShirtIconSub({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.62 1.96v4.42a2 2 0 0 0 .39 1.16l2.23 2.97a2 2 0 0 1 .38 1.15V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3.86a2 2 0 0 1 .38-1.15l2.23-2.97a2 2 0 0 0 .39-1.16V5.42a2 2 0 0 0-1.62-1.96Z"></path>
        </svg>
    );
}

function BagIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
    );
}

function CrownIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7Z"></path>
            <path d="M12 17H12v.01"></path>
        </svg>
    );
}


function IdeaTag({ name, icon, onClick, activeIdea, isThinking }: {
    name: string;
    icon: React.ReactNode;
    onClick: (topic: string) => void;
    activeIdea: string | null;
    isThinking: boolean;
}) {
    const isActive = activeIdea === name;
    return (
        <button
            type="button"
            disabled={isThinking}
            onClick={() => onClick(name)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-md border transition-all flex-shrink-0 text-xs flex items-center gap-2 ${isActive
                ? 'bg-[#222] text-white border-[#444]'
                : 'bg-[#1a1a1a] text-[#aaa] border-[#333] hover:border-[#444] hover:text-white'
                } ${isThinking && !isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {isActive ? <Loader2 className="w-3 h-3 animate-spin" /> : icon}
            <span className="font-medium">{name}</span>
        </button>
    );
}

function LinkedinIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
    );
}

function InstagramIconSub({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
    );
}

function XIconSub({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function YoutubeIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    );
}

function FacebookIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    );
}

function PinterestIcon({ className = "w-3 h-3" }: { className?: string }) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" className={className}>
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.966 1.406-5.966s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
    );
}

function SidebarTab({ id, icon, label, isExpanded, activeTab, onClick }: {
    id: string;
    icon: React.ReactNode;
    label: string;
    isExpanded: boolean;
    activeTab: string;
    onClick: () => void;
}) {
    const isActive = activeTab === id;
    return (
        <div className="relative group/tooltip">
            <button
                onClick={onClick}
                className={`flex items-center group rounded-md justify-center transition-all duration-200 ${
                    isExpanded 
                    ? "w-full px-4 py-2 gap-1 justify-start" 
                    : "w-9 h-9 px-0 justify-center mx-auto gap-0"
                } ${
                    isActive 
                    ? "bg-white/10 text-white" 
                    : "text-[#888] hover:bg-white/5 hover:text-white"
                }`}
            >
                <div className={`${isActive ? "text-white" : "text-[#888] group-hover:text-white"} flex-shrink-0 flex items-center justify-center w-5 h-5`}>
                    {icon}
                </div>
                <div className={`overflow-hidden transition-all duration-200 ${isExpanded ? "opacity-100 w-auto ml-1" : "opacity-0 w-0 ml-0"}`}>
                    <span className="text-[14px] font-medium font-archivo whitespace-nowrap">{label}</span>
                </div>
            </button>
            {!isExpanded && (
                <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#0a0a0a] border border-white/10 text-white text-[12px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-[999] translate-x-[-10px] group-hover/tooltip:translate-x-0 font-archivo">
                    {label}
                </div>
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
