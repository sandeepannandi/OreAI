"use client";

import React, { useState, useEffect, useRef, useId, useCallback } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { VideoPreview } from '@/components/video-preview';
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
    Check,
    Pencil,
    Move, Plus, Cog, CreditCard, LogOut, Trash2,
    Search,
    MoreHorizontal,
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
    Zap, Palette,
    Upload, Save,
    SwatchBook,
    LayoutDashboard,
    Brain,
    ArrowRight,
    Linkedin,
    Instagram,
    Twitter,
    Youtube,
    Facebook,
    Folder,
    Tag,
    Ticket,
    Calendar,
    UserPlus,
    Gift,
    Mail,
    Mic,
    Users,
    Sparkle,
    CheckCircle,
    Scale,
    TrendingUp,
    Heart,
    ShoppingBag,
    Crown,
    Pin, AlertCircle,
    ChevronUp,
    Clapperboard,
    MessagesSquare,
    Share2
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
import Walkthrough from "./walkthrough";
import Library from "./library";
import DeleteVideoModal from "./deletevideomodal";
import { GridLoadingArea } from "@/components/GridLoadingArea";
import UsageModal from "./usagemodal";
import OutOfCreditsModal from "./outofcreditsmodal";
import FeedbackModal from "./feedbackmodal";
import AdLibraryModal from "./adlibrarymodal";
import ResizeModal from "./resizemodal";
import InviteTeamModal from "./inviteteammodal";
import BillingModal from "./billingmodal";
import CommentModal from "./commentmodal";
import TeamSettingsModal from "./teamsettingsmodal";
import { TeamEmptyState } from "@/components/TeamEmptyState";
import CreateTeamBrandModal from "./createteambrandmodal";
import ImportBrandToTeamModal from "./importbrandtoteammodal";
import { TemplateEditorPanel } from "@/components/TemplateEditorPanel";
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

const AUTOCOMPLETE_SUGGESTIONS: Record<string, string> = {
    // Product & Skincare
    "product shot": " of a premium skincare bottle on a floating travertine stone podium, accompanied by delicate green botanical leaves, shot with crisp studio lighting and soft natural shadows",
    "make a product shot": " of a premium skincare bottle on a floating travertine stone podium, accompanied by delicate green botanical leaves, shot with crisp studio lighting and soft natural shadows",
    "a product shot": " of a premium skincare bottle on a floating travertine stone podium, accompanied by delicate green botanical leaves, shot with crisp studio lighting and soft natural shadows",
    "skincare mockup": " set containing multiple cream jars, sleek frosted glass textures, water splashes, floating droplets, and a clean white studio background",
    "cosmetic mockup": " on a light marble plate, featuring luxury dropper bottles, soft shadows from olive branches, and highly realistic cream textures",
    "packaging mockup": " for an organic cold press juice bottle, cardboard box container nearby, detailed realistic paper texture, soft studio lighting, overhead view",
    "juice bottle mockup": " featuring a frosted glass bottle, fresh orange slices around, condensation droplets, bright studio background, and vibrant branding colors",
    "t-shirt mockup": " showcasing a premium oversized streetwear tee on a minimalist hanger, soft shadows on a concrete wall, realistic cotton fabric folds, and high-definition details",
    
    // Logos & Branding
    "minimalist logo": " design for a luxury high-end brand, clean vector lines, high-contrast black and white, centered composition, elegant modern typography",
    "company logo": " concept using golden ratio geometry, elegant serif typeface, clean flat design style, vector format, high-end presentation mockup",
    "logo design": " with bold geometric shapes, modern vibrant gradients, sleek vector lines, minimalist symbol, and high-contrast dark gray background",
    "corporate branding": " identity guidelines template showing business card designs, clean color grids, modern typographic rules, and centered icon placement",
    "creative branding": " photography on a clean neutral plaster surface with natural leaf shadow overlay, displaying letterheads, business cards, and envelopes",
    "flat lay": " photography of luxury branding stationery kits, business cards, letterheads, and envelopes arranged on a clean concrete texture under direct hard sunlight",
    
    // Styling & Prints
    "streetwear poster": " layout showcasing graffiti-style typography, high-contrast grunge overlay textures, retro halftones, and raw urban streetwear aesthetics",
    "editorial photo": " of a fashion model walking through a vibrant urban environment, soft golden hour backlighting, shot on premium 35mm film color grade",
    "vintage poster": " design featuring distressed paper textures, warm muted earth tone palette, bold nostalgic serif lettering, and organic retro illustrations",
    "neon banner": " capturing glowing holographic displays, dark wet cyberpunk city alleyways, vivid pink and teal reflections, and hyper-detailed volumetric atmosphere",
    "risograph print": " of organic botanical flowers and leafy stems, dual-tone overlay alignment, subtle paper halftone grain texture, and retro editorial aesthetic",
    "vaporwave style": " landscape featuring chrome grid valleys, glowing wireframe mountains, giant pink neon sun, and glitch art elements under a starry purple sky",
    "brutalist poster": " layout containing bold heavy typography, raw concrete textures, high-contrast monochrome design, and asymmetrical industrial structural grids",
    "oil painting": " portrait with thick textured impasto brush strokes, dramatic chiaroscuro lighting, rich warm color tones, and classic museum gallery style",
    "watercolor sketch": " of a cozy street cafe in Paris, soft painterly washes, loose ink outlines, colorful flower pots, and warm inviting architectural details",
    "double exposure": " portrait blending a female silhouette with a dense pine forest canopy, high contrast monochrome tones, surreal and artistic visual storytelling",
    
    // UI & Web
    "glassmorphism ui": " card dashboard layout on a vibrant colorful blur backdrop, frosted glass textures, clean modern outline icons, and sleek technical typography",
    "landing page mockup": " showcase for a modern mobile app, featuring floating 3D glass cards, colorful organic shapes, dark mode aesthetic, and sleek UI layouts",
    "modern website": " hero section layout with high-end glassmorphism cards, premium dark mode, and sleek orange glowing call-to-action buttons",
    "hero section": " image for SaaS landing page, featuring floating 3D dashboard components, glowing neon gradients, and premium abstract elements",
    "instagram post": " mockup template highlighting asymmetrical grid image frames, elegant serif headers, minimalist layouts, and clean neutral beige color schemes",
    "social media card": " pack showcasing high-contrast neon graphics, bold asymmetrical layout grids, serif headlines, and abstract 3D elements",
    
    // 3D & Scene Design
    "3d render": " of an isometric modern workspace, low-poly style architecture with vibrant clay textures, and soft warm ambient glow lights",
    "e-commerce banner": " layout showcasing floating abstract geometry podiums, pastel gradient background, minimal vector design elements, and high-fidelity raytraced glass material",
    "billboard mockup": " in a bustling urban cross street, realistic outdoor shadows, wide-angle cinematic camera perspective, and high-contrast dramatic visual elements",
    "claymation character": " model with detailed clay fingerprints, soft warm stop-motion lighting, cute whimsical facial expressions, and high-definition material textures",
    "cyberpunk street": " scene highlighting glowing neon signage, wet reflective asphalt streets, rain dripping down, futuristic flying cars, and deep cinematic shadows",
    "cinematic lighting": " scene with soft volumetric fog, warm backlight separator, realistic raytraced shadows, and highly detailed 8k photography settings",
    "aerial photography": " of turquoise ocean waves crashing against dark volcanic rocks, clean white seafoam, high contrast drone perspective, and rich natural textures",
    "concept art": " of a sci-fi workspace with glowing control panels, holographic diagrams, futuristic tools, and deep atmospheric shadows",
    "isometric illustration": " of a startup office environment, cute low-poly models, warm glowing lights, and clean clay textures",
    "product presentation": " display layout with floating marble platforms, soft gradient background, and photorealistic product render"
};

export default function WorkspaceDashboard() {
    const { id, team_id } = useParams();
    const [messages, setMessages] = useState<
        Array<{ type: "user" | "assistant"; content: string }>
    >([]);
    const [input, setInput] = useState("");
    const [suggestion, setSuggestion] = useState("");
    const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!input) {
            setSuggestion("");
        }
    }, [input]);

    useEffect(() => {
        return () => {
            if (debounceTimeout) clearTimeout(debounceTimeout);
        };
    }, [debounceTimeout]);

    const handleInputChange = (val: string) => {
        setInput(val);
        setSuggestion("");

        if (debounceTimeout) {
            clearTimeout(debounceTimeout);
        }

        const timeout = setTimeout(() => {
            if (!val) return;
            const lowerVal = val.toLowerCase();
            for (const key of Object.keys(AUTOCOMPLETE_SUGGESTIONS)) {
                for (let len = Math.min(key.length, lowerVal.length); len >= 2; len--) {
                    const fragment = key.substring(0, len);
                    if (lowerVal.endsWith(fragment)) {
                        const suffix = key.substring(len) + AUTOCOMPLETE_SUGGESTIONS[key];
                        setSuggestion(suffix);
                        return;
                    }
                }
            }
        }, 300);

        setDebounceTimeout(timeout);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Tab" && suggestion) {
            e.preventDefault();
            setInput(prev => prev + suggestion);
            setSuggestion("");
            setTimeout(() => {
                if (textareaRef.current) {
                    textareaRef.current.focus();
                    textareaRef.current.selectionStart = textareaRef.current.value.length;
                    textareaRef.current.selectionEnd = textareaRef.current.value.length;
                }
            }, 0);
        } else if (e.key === "Enter" && e.ctrlKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const syncScroll = () => {
        if (overlayRef.current && textareaRef.current) {
            overlayRef.current.scrollTop = textareaRef.current.scrollTop;
        }
    };

    const [authChecking, setAuthChecking] = useState(true);
    const [isThinking, setIsThinking] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [thinkingStage, setThinkingStage] = useState<"thinking" | "extracting" | "creating" | null>(null);
    const [dimensionOpen, setDimensionOpen] = useState(false);
    const [selectedDimension, setSelectedDimension] = useState("Widescreen (16:9)");
    const [activeGenerationDimension, setActiveGenerationDimension] = useState(selectedDimension);
    const [resolutionOpen, setResolutionOpen] = useState(false);
    const [selectedResolution, setSelectedResolution] = useState("2K");
    const [durationOpen, setDurationOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState(150);
    const [selectedImages, setSelectedImages] = useState<string[]>([]);
    const [longHoveredImage, setLongHoveredImage] = useState<string | null>(null);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);

    const [isVideoMode, setIsVideoMode] = useState(false);
    const [isAnimationMode, setIsAnimationMode] = useState(false);
    const [adLibraryActiveCategory, setAdLibraryActiveCategory] = useState("All");
    const [isAdLibraryMoreOpen, setIsAdLibraryMoreOpen] = useState(false);
    const [adLibraryData, setAdLibraryData] = useState<AdLibraryData>(adLibraryRawData as AdLibraryData);
    const [adLibraryMixedImages, setAdLibraryMixedImages] = useState<MixedImage[]>([]);

    useEffect(() => {
        if (adLibraryData && adLibraryMixedImages.length === 0) {
            const mixed = Object.entries(adLibraryData.categoriesData).flatMap(([key, cat]) =>
                cat.images.map(img => ({ name: img, category: key }))
            );
            setAdLibraryMixedImages(mixed);
        }
    }, [adLibraryData, adLibraryMixedImages.length]);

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
    const [isOutOfCreditsOpen, setIsOutOfCreditsOpen] = useState(false);
    const [requiredCreditsForAction, setRequiredCreditsForAction] = useState<number | null>(null);
    const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
    const [isManageTeamOpen, setIsManageTeamOpen] = useState(false);



    const [isExtracting, setIsExtracting] = useState(false);
    const [extractionUrl, setExtractionUrl] = useState("");
    const [isNewWorkspace, setIsNewWorkspace] = useState(false);
    const [credits, setCredits] = useState(2);
    const [activeIdea, setActiveIdea] = useState<string | null>(null);
    const [videoCode, setVideoCode] = useState<string | null>(null);
    const [editingVideo, setEditingVideo] = useState<{ id: string; code: string; prompt: string; dimensions?: string; assets?: string[] } | null>(null);
    const [videoMetadata, setVideoMetadata] = useState<{ schema: any; props: any } | null>(null);
    const [videoLiveProps, setVideoLiveProps] = useState<Record<string, any>>({});
    const [activeTemplate, setActiveTemplate] = useState<any | null>(null);
    const [isSavingVideoProps, setIsSavingVideoProps] = useState(false);
    const [videos, setVideos] = useState<Array<{ id: string; code: string; prompt: string; duration: number; dimensions?: string; assets?: string[]; created_at?: string }>>([]);
    const [images, setImages] = useState<Array<{
        id: string;
        url: string;
        prompt: string;
        dimensions: string;
        quality: string;
        reference_assets?: string[];
        created_at: string;
        isResizing?: boolean;
        isRegenerating?: boolean;
        isRefining?: boolean;
    }>>([]);
    const [videoTemplates, setVideoTemplates] = useState<Array<{ id: string; title: string; subtitle: string; component_code: string; width?: number; height?: number; duration?: number }>>([]);
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);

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
    const [editingSection, setEditingSection] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<any>(null);
    const [brandError, setBrandError] = useState<string | null>(null);

    const updateBrandDetail = async (field: string, newValue: any) => {
        if (!isAdmin || !brandData?.id) return;
        setBrandError(null);

        // Constraints
        if (field === 'summary' || field === 'tagline') {
            if (!newValue || newValue.trim().length === 0) {
                setBrandError(`${field.charAt(0).toUpperCase() + field.slice(1)} cannot be empty.`);
                return;
            }
        }

        if (field === 'fonts' && (!newValue || newValue.length < 1)) {
            setBrandError("At least one font is required.");
            return;
        }

        if ((field === 'tone' || field === 'aesthetic') && (!newValue || newValue.length < 2)) {
            setBrandError(`At least 2 brand ${field}s are required.`);
            return;
        }

        try {
            const { error } = await supabaseClient
                .from('brands')
                .update({ [field]: newValue })
                .eq('id', brandData.id);

            if (error) throw error;

            setBrandData((prev: any) => ({ ...prev, [field]: newValue }));
            setEditingSection(null);
            setEditValue(null);
            setBrandError(null);
        } catch (error) {
            console.error('Error updating brand:', error);
            setBrandError('Failed to update brand detail.');
        }
    };

    const handleExportBrandKit = async () => {
        if (!brandData) return;

        try {
            const { default: jsPDF } = await import('jspdf');
            // @ts-ignore
            const { formatHex, parse } = await import('culori');

            const oreColor = '#C68E17';
            const sidebarWidth = 100;

            // High-precision color conversion helper
            const getRgb = (colorStr: string): [number, number, number] => {
                if (!colorStr) return [0, 0, 0];
                const s = colorStr.trim();

                try {
                    // Try Culori converter first (high precision for oklab/oklch)
                    const { converter, rgb: culoriRgb } = require('culori');
                    const toRgb = converter('rgb');
                    const converted = toRgb(s);
                    if (converted) {
                        return [
                            Math.round(Math.max(0, Math.min(1, converted.r)) * 255),
                            Math.round(Math.max(0, Math.min(1, converted.g)) * 255),
                            Math.round(Math.max(0, Math.min(1, converted.b)) * 255)
                        ];
                    }
                } catch (e) {
                    console.warn('Culori conv error:', e);
                }

                // Fallback to Canvas for browser-level resolution (handles vars, etc.)
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = 1; canvas.height = 1;
                    const ctx = canvas.getContext('2d', { willReadFrequently: true });
                    if (ctx) {
                        ctx.fillStyle = s;
                        ctx.fillRect(0, 0, 1, 1);
                        const data = ctx.getImageData(0, 0, 1, 1).data;
                        return [data[0], data[1], data[2]];
                    }
                } catch (e) { }

                return [0, 0, 0];
            };

            const getRoundedLogo = async (url: string) => {
                try {
                    const img = new window.Image();
                    img.crossOrigin = "Anonymous";
                    await new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = reject;
                        img.src = url;
                    });
                    const size = Math.min(img.width, img.height);
                    const canvas = document.createElement('canvas');
                    canvas.width = size; canvas.height = size;
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.beginPath();
                        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
                        ctx.clip();
                        ctx.drawImage(img, (size - img.width) / 2, (size - img.height) / 2, img.width, img.height);
                    }
                    return { data: canvas.toDataURL('image/png'), ratio: 1 };
                } catch (e) { return null; }
            };

            const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
            const brandName = brandData.site_url?.replace(/^https?:\/\//, '').replace(/\/$/, '') || "Brand";

            // --- Page 1: COVER ---
            doc.setFillColor(oreColor);
            doc.rect(0, 0, 297, 210, 'F');

            const logoObj = brandData.logo_url ? await getRoundedLogo(brandData.logo_url) : null;
            if (logoObj) {
                doc.addImage(logoObj.data, 'PNG', 20, 20, 25, 25);
            }

            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(82);
            doc.text('BRAND', 20, 100);
            doc.text('GUIDELINE', 20, 135);

            doc.setFont("helvetica", "normal");
            doc.setFontSize(18);
            doc.text(`A complete guideline of ${brandName}`, 20, 155);

            doc.setLineWidth(1.5);
            doc.setDrawColor(255, 255, 255);
            doc.line(20, 165, 120, 165); // Increased line width

            doc.setFontSize(16);
            doc.text('A brand study by Ore', 20, 175);

            // --- Page 2: TOC ---
            doc.addPage();
            doc.setFillColor(oreColor);
            doc.rect(0, 0, 120, 210, 'F'); // Increased width
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(42);
            doc.text('TABLE OF\nCONTENT', 15, 45);

            doc.setTextColor(0, 0, 0);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(16);
            const contents = [
                '01  Brand Overview',
                '02  Brand Colors',
                '03  Typography',
                '04  Voice, Aesthetic & Usage'
            ];
            contents.forEach((item, i) => {
                doc.text(item, 140, 70 + (i * 20));
                doc.setDrawColor(230, 230, 230);
                doc.setLineWidth(0.5);
                doc.line(140, 75 + (i * 20), 270, 75 + (i * 20));
            });

            // --- Page 3: BRAND OVERVIEW ---
            doc.addPage();
            doc.setFillColor(oreColor);
            doc.rect(0, 0, sidebarWidth, 210, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(42);
            doc.text('BRAND\nOVERVIEW', 15, 45);

            doc.setTextColor(0, 0, 0);
            if (logoObj) {
                doc.addImage(logoObj.data, 'PNG', 120, 20, 20, 20);
                doc.setFont("helvetica", "bold");
                doc.setFontSize(18);
                doc.text(brandName.toUpperCase(), 145, 33);
            }

            doc.setFont("helvetica", "normal");
            doc.setFontSize(13); // Increased from 11
            const overviewIntro = "The brand identity is the soul of our organization. It encompasses everything from the way we communicate to the visual elements that represent us in the world. This overview sets the foundation for our shared understanding and future growth.";
            const introLines = doc.splitTextToSize(overviewIntro, 160);
            doc.text(introLines, 120, 55);

            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            doc.text('SUMMARY', 120, 105);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(14);
            const summaryLines = doc.splitTextToSize(brandData.summary || 'Empowering your identity.', 160);
            doc.text(summaryLines, 120, 115);

            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            doc.text('TAGLINE', 120, 145);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(14);
            const taglineLines = doc.splitTextToSize(`"${brandData.tagline || ''}"`, 160);
            doc.text(taglineLines, 120, 155);

            // --- Page 4: COLOR PALETTE ---
            doc.addPage();
            doc.setFillColor(oreColor);
            doc.rect(0, 0, sidebarWidth, 210, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(42);
            doc.text('COLOR\nPALETTE', 15, 45);

            doc.setTextColor(0, 0, 0);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(13); // Increased from 11
            const colorIntro = "Color is one of our most recognizable brand assets. It creates emotion, drives recognition, and differentiates us in the marketplace. Accurate reproduction of these colors across all media is essential for maintaining brand consistency.";
            const colorIntroLines = doc.splitTextToSize(colorIntro, 160);
            doc.text(colorIntroLines, 120, 40);

            if (brandData.colors) {
                for (let i = 0; i < brandData.colors.length && i < 9; i++) {
                    const colorString = brandData.colors[i];
                    const row = Math.floor(i / 3);
                    const col = i % 3;

                    const [r, g, b] = getRgb(colorString);
                    const x = 120 + (col * 55);
                    const y = 70 + (row * 45);

                    doc.setFillColor(r, g, b);
                    doc.rect(x, y, 45, 30, 'F');

                    doc.setFontSize(7);
                    doc.setTextColor(0, 0, 0);
                    const wrappedLabel = doc.splitTextToSize(colorString, 45);
                    doc.text(wrappedLabel, x, y + 35);
                }
            }

            // --- Page 5: TYPOGRAPHY ---
            doc.addPage();
            doc.setFillColor(oreColor);
            doc.rect(0, 0, sidebarWidth, 210, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(42);
            doc.text('TYPO\nGRAPHY', 15, 45);

            doc.setTextColor(0, 0, 0);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(13); // Increased from 11
            const typoIntro = "Our typography conveys clear communication and sets the visual tone of our messages. Using our designated typefaces consistently helps reinforce our brand's character and ensures readability across all standard and digital platforms.";
            const typoIntroLines = doc.splitTextToSize(typoIntro, 160);
            doc.text(typoIntroLines, 120, 40);

            if (brandData.fonts && brandData.fonts.length > 0) {
                doc.setFont("helvetica", "bold");
                doc.setFontSize(52);
                doc.text(brandData.fonts[0].toUpperCase(), 120, 100);
                if (brandData.fonts[1]) {
                    doc.text(brandData.fonts[1].toUpperCase(), 120, 150); // Same font size 52
                }
            }

            // --- Page 6: VOICE, AESTHETIC & USAGE ---
            doc.addPage();

            // Row 1: Brand Voice
            doc.setFillColor(oreColor);
            doc.rect(0, 0, sidebarWidth, 70, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold"); doc.setFontSize(28);
            doc.text('BRAND\nVOICE', 15, 30);
            doc.setTextColor(0, 0, 0); doc.setFont("helvetica", "bold"); doc.setFontSize(16); // Tag is bold
            const voiceText = Array.isArray(brandData.tone) ? brandData.tone.join(', ') : brandData.tone;
            doc.text(voiceText?.toUpperCase() || 'CONSISTENT AND CLEAR', 120, 35);

            // Row 2: Aesthetic
            doc.setFillColor(oreColor);
            doc.rect(0, 70, sidebarWidth, 70, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold"); doc.setFontSize(28);
            doc.text('VISUAL\nAESTHETIC', 15, 100);
            doc.setTextColor(0, 0, 0); doc.setFont("helvetica", "bold"); doc.setFontSize(16); // Tag is bold
            const aestText = Array.isArray(brandData.aesthetic) ? brandData.aesthetic.join(', ') : brandData.aesthetic;
            const aestLines = doc.splitTextToSize(aestText?.toUpperCase() || 'CLEAN AND MODERN', 160);
            doc.text(aestLines, 120, 105);

            // Row 3: Usage
            doc.setFillColor(oreColor);
            doc.rect(0, 140, sidebarWidth, 70, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold"); doc.setFontSize(28);
            doc.text('USAGE\nRULES', 15, 170);

            // Dos Green BG
            doc.setFillColor(220, 252, 231); // light green
            doc.rect(115, 145, 80, 60, 'F');
            doc.setTextColor(22, 101, 52); // dark green
            doc.setFont("helvetica", "bold"); doc.setFontSize(14);
            doc.text("DO'S", 120, 155);
            doc.setFont("helvetica", "normal"); doc.setFontSize(11);
            const dosItems = [
                '• Use primary logo on clean backgrounds',
                '• Maintain consistent white space',
                '• Express the brand character'
            ];
            dosItems.forEach((text, i) => {
                const lines = doc.splitTextToSize(text, 70);
                doc.text(lines, 120, 165 + (i * 12)); // Adjust spacing for wrapped lines
            });

            // Donts Red BG
            doc.setFillColor(254, 226, 226); // light red
            doc.rect(205, 145, 80, 60, 'F');
            doc.setTextColor(153, 27, 27); // dark red
            doc.setFont("helvetica", "bold"); doc.setFontSize(14);
            doc.text("DON'TS", 210, 155);
            doc.setFont("helvetica", "normal"); doc.setFontSize(11);
            const dontsItems = [
                '• Do not stretch or distort',
                '• Avoid unapproved colors',
                '• Do not overlay on busy images'
            ];
            dontsItems.forEach((text, i) => {
                const lines = doc.splitTextToSize(text, 70);
                doc.text(lines, 210, 165 + (i * 12));
            });

            doc.save(`${brandName.replace(/\s+/g, '_')}_Style_Guide.pdf`);
        } catch (error) { console.error('Failed to export PDF:', error); }
    };

    const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
    const [isPromptGuideOpen, setIsPromptGuideOpen] = useState(false);

    const [userName, setUserName] = useState<string>("Name");
    const [userEmail, setUserEmail] = useState<string>("example@email.com");
    const [userId, setUserId] = useState<string | null>(null);
    const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
    const accountModalId = useId();
    const createNewModalId = useId();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const deleteModalId = useId();
    const pricingModalId = useId();
    const outOfCreditsModalId = useId();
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
    const [selectedImageForAnimate, setSelectedImageForAnimate] = useState<string | null>(null);
    const [activeResizeId, setActiveResizeId] = useState<string | null>(null);
    const resizeDropdownRef = useRef<HTMLDivElement>(null);
    const [recreateImages, setRecreateImages] = useState<string[]>([]);
    const [resizingImages, setResizingImages] = useState<string[]>([]);
    const [sourceResizingImages, setSourceResizingImages] = useState<string[]>([]);
    const [sourceRegeneratingImages, setSourceRegeneratingImages] = useState<string[]>([]);
    const [refiningImages, setRefiningImages] = useState<string[]>([]);
    const [sourceRefiningImages, setSourceRefiningImages] = useState<string[]>([]);
    const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

    const [maxCredits, setMaxCredits] = useState(2);
    const [maxAssets, setMaxAssets] = useState(2000); // Set high so it doesn't block, credits are the real limit
    const [planName, setPlanName] = useState("Free");
    const [currentPlanId, setCurrentPlanId] = useState("free");
    const [resetDate, setResetDate] = useState<string>("");
    const [isBillingOpen, setIsBillingOpen] = useState(false);
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [commentingAsset, setCommentingAsset] = useState<{ id: string; type: 'image' | 'video'; url?: string } | null>(null);
    const billingModalId = useId();
    const [fullSubscription, setFullSubscription] = useState<{ plan_id: string; status: string; current_period_end?: string } | null>(null);
    const [isSwitching, setIsSwitching] = useState(false);
    const [activeSidebarTab, setActiveSidebarTab] = useState("overview");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [loadingWorkspaces, setLoadingWorkspaces] = useState(true);

    // Video Error & Refund State
    const [videoErrorNotification, setVideoErrorNotification] = useState<{ message: string; type: 'error' | 'success' } | null>(null);
    const [failedVideoIds, setFailedVideoIds] = useState<Set<string>>(new Set());
    const [isLiveEditorOpen, setIsLiveEditorOpen] = useState(false);
    const lastMetadataRef = useRef<string>("");
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
    const searchDropdownRef = useRef<HTMLDivElement | null>(null);
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const handleVideoError = async (videoId: string, errorMsg: string) => {
        // Prevent double-processing same error
        if (failedVideoIds.has(videoId)) return;
        setFailedVideoIds(prev => new Set(prev).add(videoId));

        console.error(`Handling Video Error for ${videoId}:`, errorMsg);

        const isRefinement = !!editingVideo && editingVideo.id === videoId;
        const targetVideo = videos.find(v => v.id === videoId);

        // 1. Show Notification
        setVideoErrorNotification({
            message: isRefinement ? "Video refinement failed. Reverting changes..." : "Video generation failed. Removing broken video...",
            type: 'error'
        });

        // 2. Logic Cleanup
        if (isRefinement) {
            // Revert state for refinement
            setIsThinking(false);
            setThinkingStage(null);
            // Optionally revert the code if we track history, but usually refinement is just a local state change until save
        } else {
            // New generation failure: Remove from UI and DB
            setVideos(prev => prev.filter(v => v.id !== videoId));

            // Delete from Supabase
            if (videoId.length > 20) { // Check if it's a UUID
                await supabaseClient.from('brand_videos').delete().eq('id', videoId);
            }
        }

        // 3. Process Refund
        try {
            // Logic to calculate amount based on duration (matching generation logic)
            let creditsToRefund = 1;
            if (targetVideo) {
                if (targetVideo.duration >= 1800) creditsToRefund = 3;
                else if (targetVideo.duration >= 900) creditsToRefund = 2;
            }

            const response = await fetch("/api/video/refund", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    amount: creditsToRefund,
                    teamId: activeTeamId,
                    brandId: id as string,
                    reason: `Rendering Error: ${errorMsg}`
                })
            });

            if (response.ok) {
                const data = await response.json();
                setCredits(data.newBalance);
                setVideoErrorNotification({
                    message: `Success! ${creditsToRefund} credits were refunded to your account.`,
                    type: 'success'
                });
            }
        } catch (refundErr) {
            console.error("Failed to process refund:", refundErr);
        }

        // Auto-dismiss notification
        setTimeout(() => setVideoErrorNotification(null), 6000);
    };

    // Derived state for empty team view
    const isTeamEmpty = !!activeTeamId && !id && workspaces.length === 0 && !authChecking && !isSwitching && !loadingWorkspaces;
    const isPersonalEmpty = !activeTeamId && workspaces.length === 0 && !authChecking && !isSwitching && !loadingWorkspaces;

    const router = useRouter();

    const getNavigationPath = (view: string) => {
        const brandId = id || "be64e454-89c2-4e80-8da4-93dbd3fb9c17";
        if (activeTeamId) {
            return `/team/${activeTeamId}/brand/${brandId}?view=${view}`;
        }
        return `/brand/${brandId}?view=${view}`;
    };

    const clearTimers = () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
    };

    const getAspectRatioFromDimensions = (dims?: string) => {
        if (!dims) return "1 / 1";

        // Handle "Portrait (4:5)" or "4:5" formats
        const ratioMatch = dims.match(/\((\d+):(\d+)\)/) || dims.match(/(\d+):(\d+)/);
        if (ratioMatch) {
            return `${ratioMatch[1]} / ${ratioMatch[2]}`;
        }

        // Handle "1024x1024" format
        const pixelMatch = dims.match(/(\d+)\s*[xX]\s*(\d+)/);
        if (pixelMatch) {
            return `${pixelMatch[1]} / ${pixelMatch[2]}`;
        }

        return "1 / 1";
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

    // Handle extractUrl from landing page
    useEffect(() => {
        if (authChecking) return;
        const url = searchParams?.get("extractUrl");
        if (url) {
            setExtractionUrl(url);
            setIsExtracting(true);
        }
    }, [authChecking, searchParams]);

    // Sync extraction state to URL for reload persistence
    useEffect(() => {
        if (authChecking) return;

        const params = new URLSearchParams(searchParams?.toString() || "");
        if (isExtracting && extractionUrl) {
            if (params.get("extractUrl") !== extractionUrl) {
                params.set("extractUrl", extractionUrl);
                router.replace(`${window.location.pathname}?${params.toString()}`);
            }
        } else if (!isExtracting && params.has("extractUrl")) {
            params.delete("extractUrl");
            const search = params.toString();
            router.replace(`${window.location.pathname}${search ? `?${search}` : ""}`);
        }
    }, [isExtracting, extractionUrl, searchParams, authChecking, router]);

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

    const handleVideoMetadataLoaded = useCallback((meta: { schema: any; props: any } | null) => {
        if (!meta) {
            if (lastMetadataRef.current !== "null") {
                lastMetadataRef.current = "null";
                setVideoMetadata(null);
                setVideoLiveProps({});
            }
            return;
        }

        const metaString = JSON.stringify({ s: meta.schema, p: meta.props });
        if (metaString === lastMetadataRef.current) return;

        lastMetadataRef.current = metaString;


        setVideoMetadata(meta);
        setVideoLiveProps(prev => {
            const hasExisting = Object.keys(prev).length > 0;
            // Only overwrite if it's the first time or if we have no existing props
            // This prevents overwriting user's live edits if the video re-renders
            return hasExisting ? prev : { ...meta.props };
        });
    }, []);

    useEffect(() => {
        const view = searchParams?.get("view");
        if (!view) return;

        const viewMap: Record<string, string> = {
            "brand_details": "brand",
            "uploads": "uploads",
            "overview": "overview",
            "images": "images",
            "videos": "videos",
            "ideas": "ideas",
            "curated": "curated",
            "ad-library": "ad-library",
            "animation": "animation",
            "video-templates": "video-templates",
        };

        if (viewMap[view]) {
            const activeTab = viewMap[view];
            setActiveSidebarTab(activeTab);

            // Sync generation modes
            if (activeTab === "videos") {
                setIsVideoMode(true);
                setIsAnimationMode(false);
            } else {
                setIsVideoMode(false);
                setIsAnimationMode(false);
            }
        }
    }, [searchParams]);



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
        if (credits < 1) {
            setRequiredCreditsForAction(1);
            setIsOutOfCreditsOpen(true);
            return;
        }
        const tempId = `regen-${Date.now()}`;
        const sourceId = img.id;

        setRegeneratingImages(prev => [...prev, tempId]);
        setSourceRegeneratingImages(prev => [...prev, sourceId]);

        // Prepend placeholder
        setImages(prev => [{
            id: tempId,
            url: '',
            prompt: img.prompt,
            dimensions: img.dimensions,
            quality: img.quality,
            isRegenerating: true,
            created_at: new Date().toISOString(),
            reference_assets: img.reference_assets
        }, ...prev]);

        try {
            const response = await fetch("/api/images/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: img.prompt,
                    brandData,
                    dimensions: img.dimensions,
                    resolution: img.quality === 'high' ? '4K' : '2K',
                    assets: [], // Don't send reference assets for fresh regeneration
                    isRegeneration: true,
                    teamId: activeTeamId || null,
                }),
            });

            if (!response.ok) {
                if (response.status === 402) {
                    setRequiredCreditsForAction(1);
                    setIsOutOfCreditsOpen(true);
                }
                throw new Error("Failed to regenerate");
            }

            const data = await response.json();

            setImages(prev => prev.map(i => i.id === tempId ? {
                ...i,
                id: data.id || `regen-${Date.now()}`,
                url: data.public_url,
                reference_assets: data.reference_assets || img.reference_assets,
                created_at: new Date().toISOString(),
                isRegenerating: false
            } : i));

            // Refresh credits
            if (userId) fetchCredits(userId);
        } catch (err) {
            console.error("Regeneration error:", err);
            setRegeneratingImages(prev => prev.filter(id => id !== tempId));
            setSourceRegeneratingImages(prev => prev.filter(id => id !== sourceId));
            setImages(prev => prev.filter(i => i.id !== tempId));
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
                link.download = `itsore-${id}.svg`;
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
            link.download = `itsore-${id}.${format}`;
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
        if (credits < 1) {
            setRequiredCreditsForAction(1);
            setIsOutOfCreditsOpen(true);
            return;
        }
        const tempId = `resize-${Date.now()}`;
        const sourceId = img.id;

        // Add to resizing states
        setResizingImages(prev => [...prev, tempId]);
        setSourceResizingImages(prev => [...prev, sourceId]);

        // Prepend placeholder to images list
        setImages(prev => [{
            id: tempId,
            url: '', // Empty URL signifies it's loading/resizing
            prompt: img.prompt,
            dimensions: ratio,
            quality: img.quality,
            isResizing: true, // Special flag for placeholder
            created_at: new Date().toISOString(),
            reference_assets: img.reference_assets
        }, ...prev]);

        try {
            // Call our server-side resize API which handles Cloudinary upload and generative fill
            const resizeRes = await fetch("/api/images/resize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    imageUrl: img.url,
                    ratio: ratio
                }),
            });

            if (!resizeRes.ok) {
                const errorData = await resizeRes.json();
                throw new Error(errorData.error || "Failed to resize image");
            }

            const { url: cloudinaryUrl } = await resizeRes.json();

            const { data: newImg, error } = await supabaseClient
                .from("brand_images")
                .insert({
                    user_id: userId,
                    brand_id: brandData?.id,
                    team_id: activeTeamId || null,
                    prompt: img.prompt,
                    storage_path: img.storage_path || '', // Ensure we have a string
                    public_url: cloudinaryUrl,
                    dimensions: ratio,
                    quality: img.quality,
                    reference_assets: img.reference_assets
                })
                .select()
                .single();

            if (error) {
                console.error("Supabase Error during resize insert:", error.message, error.details, error.hint, error);
                throw error;
            }

            if (newImg) {
                // Remove tempId from resizing state and add new id
                setResizingImages(prev => prev.filter(id => id !== tempId).concat(newImg.id));
                // Note: sourceResizingImages will be cleared in handleImageLoad when the new image finishes loading

                // Replace placeholder with real image
                setImages(prev => prev.map(i => i.id === tempId ? {
                    id: newImg.id,
                    url: newImg.public_url,
                    prompt: newImg.prompt,
                    storage_path: newImg.storage_path,
                    dimensions: newImg.dimensions,
                    quality: newImg.quality,
                    reference_assets: newImg.reference_assets,
                    created_at: newImg.created_at
                } : i));

                // Deduct 1 credit for resize
                if (userId) {
                    fetch("/api/credits/deduct", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            amount: 1,
                            action: "Image Resize",
                            teamId: activeTeamId || null,
                            brandId: brandData?.id
                        })
                    }).then(async (res) => {
                        if (res.status === 402) {
                            setIsOutOfCreditsOpen(true);
                        }
                        fetchCredits(userId);
                    });
                }
            }

        } catch (err: any) {
            console.error("Generative resize failed:", err);
            // Remove placeholders and states on failure
            setResizingImages(prev => prev.filter(id => id !== tempId));
            setSourceResizingImages(prev => prev.filter(id => id !== sourceId));
            setImages(prev => prev.filter(i => i.id !== tempId));
        }
    };

    const handleImageLoad = (id: string) => {
        setResizingImages(prev => prev.filter(mid => mid !== id));
        setRegeneratingImages(prev => prev.filter(mid => mid !== id));
        setRefiningImages(prev => prev.filter(mid => mid !== id));
        setSourceResizingImages([]); // Clear source resizing states when any image finishes loading
        setSourceRegeneratingImages([]);
        setSourceRefiningImages([]);
    };

    const handleShareImage = async (img: any) => {
        if (!img || !img.id) {
            setNotification({ message: "Invalid image data", type: "error" });
            return;
        }

        try {
            let slug = img.share_slug;
            const needsSlugUpdate = !slug;
            const needsPublicUpdate = !img.is_public;

            if (needsSlugUpdate) {
                // Generate a random 7-character slug
                slug = Math.random().toString(36).substring(2, 9);

                const { error } = await supabaseClient
                    .from("brand_images")
                    .update({
                        share_slug: slug,
                        is_public: true
                    })
                    .eq("id", img.id);

                if (error) {
                    console.error('Supabase update error (new slug):', error);
                    throw error;
                }

                // Update local state immediately
                setImages(prev => prev.map(i => i.id === img.id ? { ...i, share_slug: slug, is_public: true } : i));
            } else if (needsPublicUpdate) {
                const { error } = await supabaseClient
                    .from("brand_images")
                    .update({ is_public: true })
                    .eq("id", img.id);

                if (error) {
                    console.error('Supabase update error (toggle public):', error);
                    throw error;
                }

                // Update local state immediately
                setImages(prev => prev.map(i => i.id === img.id ? { ...i, is_public: true } : i));
            }

            const shareUrl = `${window.location.origin}/s/${slug}`;

            // Try to use Clipboard API, with fallback
            try {
                await navigator.clipboard.writeText(shareUrl);
                setNotification({ message: "Share link copied to clipboard!", type: "success" });
            } catch (clipErr) {
                // Fallback for browsers/contexts where clipboard API might be restricted
                const textArea = document.createElement("textarea");
                textArea.value = shareUrl;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("copy");
                document.body.removeChild(textArea);
                setNotification({ message: "Share link copied!", type: "success" });
            }

            // Persistence for visual feedback on button
            setCopiedPromptId(img.id + "-share");
            setTimeout(() => setCopiedPromptId(null), 2000);

            // Auto-hide notification
            setTimeout(() => setNotification(null), 3000);

        } catch (err: any) {
            console.error("Failed to share image:", err);
            setNotification({
                message: err.message?.includes("permission") ? "Database permission error. Check RLS." : "Failed to generate share link",
                type: "error"
            });
            setTimeout(() => setNotification(null), 4000);
        }
    };

    const filteredImages = images.filter(img =>
        (img.prompt || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredVideos = videos.filter(vid =>
        (vid.prompt || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDownloadAll = async () => {
        const activeItems = activeSidebarTab === "images" ? filteredImages : filteredVideos;
        if (activeItems.length === 0) return;

        const zip = new JSZip();
        const folderName = activeSidebarTab === "images" ? "brand-images" : "brand-videos";
        const folder = zip.folder(folderName);

        for (let i = 0; i < activeItems.length; i++) {
            const item = activeItems[i];
            const url = activeSidebarTab === "images" ? (item as any).url : (item as any).public_url || (item as any).url;
            if (!url) continue;

            try {
                const response = await fetch(url);
                const blob = await response.blob();
                const extension = activeSidebarTab === "images" ? "jpg" : "mp4";
                folder?.file(`asset-${i + 1}-${item.id.slice(0, 5)}.${extension}`, blob);
            } catch (err) {
                console.error("Failed to download item:", err);
            }
        }

        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, `${folderName}.zip`);
        setIsSearchDropdownOpen(false);
    };

    const handleDeleteAll = async () => {
        if (!window.confirm(`Are you sure you want to delete all ${activeSidebarTab}? This cannot be undone.`)) return;

        try {
            const table = activeSidebarTab === "images" ? "brand_images" : "brand_videos";
            const { error } = await supabaseClient.from(table).delete().eq('brand_id', id);

            if (error) throw error;

            if (activeSidebarTab === "images") setImages([]);
            else setVideos([]);

            setIsSearchDropdownOpen(false);
        } catch (err) {
            console.error("Failed to delete all:", err);
        }
    };

    useEffect(() => {
        if (!isSearchDropdownOpen) return;
        const handler = (e: MouseEvent) => {
            if (searchDropdownRef.current && !searchDropdownRef.current.contains(e.target as Node)) {
                setIsSearchDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [isSearchDropdownOpen]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const requiredCredits = isVideoMode 
            ? 0.5 
            : Math.max(
                selectedResolution.toLowerCase() === '4k' ? 2 : 1,
                ["4:5", "5:4", "21:9"].some(p => selectedDimension.includes(p)) ? 2 : 1
            );

        if (credits < requiredCredits) {
            setRequiredCreditsForAction(requiredCredits);
            setIsOutOfCreditsOpen(true);
            return;
        }

        const userMessage = { type: "user" as const, content: input };
        setMessages((prev) => [...prev, userMessage]);
        const userPrompt = input;
        setInput("");
        clearTimers();

        setIsLiveEditorOpen(false);
        setIsThinking(true);
        setThinkingStage("thinking");
        setActiveGenerationDimension(selectedDimension);

        if (isVideoMode) {
            setVideoCode(""); // Reset previous code
            try {
                // PHASE 1: Thinking / Strategic Blueprint
                setThinkingStage("thinking");
                const blueprintRes = await fetch("/api/video/generate-blueprint", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        prompt: userPrompt,
                        brandData,
                        selectedImages,
                        duration: selectedDuration,
                        dimensions: selectedDimension,
                    }),
                });

                if (!blueprintRes.ok) throw new Error("Failed to generate strategic blueprint");
                const { blueprint } = await blueprintRes.json();

                // PHASE 2: Creation / Code Generation
                setThinkingStage("creating");
                const response = await fetch("/api/video/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        prompt: JSON.stringify(blueprint), // Pass the blueprint as the prompt
                        brandData,
                        selectedImages,
                        referenceCode: editingVideo?.code,
                        referencePrompt: editingVideo?.prompt,
                        duration: selectedDuration,
                        dimensions: selectedDimension,
                        teamId: activeTeamId || null,
                    }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    if (response.status === 402) {
                        setRequiredCreditsForAction(0.5);
                        setIsOutOfCreditsOpen(true);
                        setInput(userPrompt);
                        throw new Error("Insufficient credits");
                    }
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
                                    // Obliterate any <think> tags from the final code
                                    const finalCode = accumulatedCode.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

                                    // Update the streaming code state with the cleaned version immediately
                                    // to avoid rendering dirty code during the transition re-render
                                    setVideoCode(finalCode);

                                    setIsThinking(false);
                                    setThinkingStage(null);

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
                                    // Keep editingVideo state so refinement panel stays open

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
            } catch (err: any) {
                console.error("Video generation error:", err);
                setIsThinking(false);
                setThinkingStage(null);
                setVideoCode(null);
                setMessages(prev => [...prev, { type: "assistant", content: err.message === "Insufficient credits" ? "Failed to generate video: Insufficient credits" : "Failed to generate video code. Please try again." }]);
            }
            return;
        }

        // Image Generation
        const isRefining = !!editingImage;
        const tempId = isRefining ? `refine-${Date.now()}` : null;
        const sourceId = editingImage?.id || null;

        if (isRefining && tempId && sourceId) {
            setRefiningImages(prev => [...prev, tempId]);
            setSourceRefiningImages(prev => [...prev, sourceId]);

            // Prepend placeholder for refinement
            setImages(prev => [{
                id: tempId,
                url: '',
                prompt: userPrompt,
                dimensions: selectedDimension,
                quality: selectedResolution.toLowerCase() === '4k' ? 'high' : 'medium',
                isRefining: true,
                created_at: new Date().toISOString(),
                reference_assets: selectedImages,
            }, ...prev]);
        }

        setIsGenerating(!isRefining);
        setIsThinking(true);
        setThinkingStage("thinking");
        setActiveGenerationDimension(selectedDimension);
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
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                if (response.status === 402) {
                    setRequiredCreditsForAction(requiredCredits);
                    setIsOutOfCreditsOpen(true);
                    setInput(userPrompt);
                }
                throw new Error(errorData.error || "Failed to generate image");
            }

            const data = await response.json();
            setIsThinking(false);
            setThinkingStage(null);

            const newImg = {
                id: data.id || (tempId || Math.random().toString(36).substr(2, 9)),
                url: data.public_url,
                prompt: userPrompt,
                dimensions: selectedDimension,
                quality: selectedResolution.toLowerCase() === '4k' ? 'high' : 'medium',
                reference_assets: selectedImages,
                created_at: new Date().toISOString()
            };

            if (isRefining && tempId) {
                setImages(prev => prev.map(i => i.id === tempId ? newImg : i));
            } else {
                setImages(prev => [newImg, ...prev]);
            }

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
            if (isRefining && tempId && sourceId) {
                setRefiningImages(prev => prev.filter(id => id !== tempId));
                setSourceRefiningImages(prev => prev.filter(id => id !== sourceId));
                setImages(prev => prev.filter(i => i.id !== tempId));
            }
            setMessages(prev => [...prev, { type: "assistant", content: `Failed to generate image: ${err.message}` }]);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDataReady = async (data: any) => {
        if (userId) {
            try {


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

                    await supabaseClient
                        .from("brands")
                        .update(brandPayload)
                        .eq("id", existingBrand.id);

                    // Indexing Trigger (Update)
                    void indexBrandData(existingBrand.id, brandPayload);

                } else {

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


            } catch (err) {
                console.error("Supabase sync error:", err);
            }
        }
    };

    const handleExtractionComplete = async (data: any) => {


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
            let query = supabaseClient
                .from("brands")
                .select("id")
                .eq("user_id", userId)
                .eq("site_url", extractionUrl);

            if (activeTeamId) {
                query = query.eq("team_id", activeTeamId);
            } else {
                query = query.is("team_id", null);
            }

            const { data: brand } = await query.maybeSingle();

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

    const handleSaveTemplate = async () => {
        if (credits < 0.5) {
            setRequiredCreditsForAction(0.5);
            setIsOutOfCreditsOpen(true);
            return;
        }
        if (!activeTemplate || !videoCode || !brandData?.id || !userId) {
            console.error("Missing data for save:", { activeTemplate, videoCode, brandDataId: brandData?.id, userId });
            return;
        }

        setIsSavingVideoProps(true);
        try {
            // Merge user's live edits into the template's default_props, then
            // replace the defaultProps block in the source code so the gallery
            // preview extracts the customized values automatically.
            let codeToSave = videoCode || activeTemplate.component_code;
            const mergedProps = { ...(activeTemplate.default_props || {}), ...videoLiveProps };

            // Deep merge nested objects
            if (activeTemplate.default_props) {
                for (const key of Object.keys(videoLiveProps || {})) {
                    if (typeof videoLiveProps[key] === 'object' && !Array.isArray(videoLiveProps[key]) && activeTemplate.default_props[key]) {
                        mergedProps[key] = { ...activeTemplate.default_props[key], ...videoLiveProps[key] };
                    }
                }
            }

            // Replace the defaultProps declaration in the code
            const propsRegex = /export\s+const\s+defaultProps[^=]*=\s*\{[\s\S]+?\n\};/;
            if (propsRegex.test(codeToSave)) {
                codeToSave = codeToSave.replace(propsRegex, `export const defaultProps = ${JSON.stringify(mergedProps, null, 2)};`);
            }

            const { data, error } = await supabaseClient
                .from('brand_videos')
                .insert([{
                    brand_id: brandData.id,
                    user_id: userId,
                    prompt_used: `Made from Template: ${activeTemplate.title}`,
                    component_code: codeToSave,
                    dimensions: `${activeTemplate.width}x${activeTemplate.height}`,
                    duration: activeTemplate.duration,
                    image_assets: selectedImages || []
                }])
                .select();

            if (error) {
                console.error("Supabase Save Error:", error);
                throw error;
            }



            // Deduct 0.5 credit for video generation
            try {
                const deductRes = await fetch("/api/credits/deduct", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        amount: 0.5,
                        action: "Template Video Save",
                        teamId: activeTeamId || null,
                        brandId: brandData.id,
                        metadata: { template_title: activeTemplate.title }
                    })
                });

                if (deductRes.status === 402) {
                    setIsOutOfCreditsOpen(true);
                }
                if (deductRes.ok) {
                    fetchCredits(userId);
                }
            } catch (deductErr) {
                console.error("Failed to deduct credits:", deductErr);
            }

            // Reset and switch view
            setActiveTemplate(null);
            setVideoLiveProps({});
            setIsLiveEditorOpen(false);
            setVideoCode(null);

            // Refresh videos
            if (brandData.id) fetchVideos(userId, brandData.id, activeTeamId);

        } catch (err) {
            console.error('Failed to save template video:', err);
            alert('Failed to save video to your gallery.');
        } finally {
            setIsSavingVideoProps(false);
        }
    };

    const fetchImages = async (uid: string, brandId?: string, teamId?: string | null) => {
        if (!uid) return;
        try {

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
                    storage_path: img.storage_path,
                    dimensions: img.dimensions,
                    quality: img.quality || 'medium',
                    reference_assets: img.reference_assets || [],
                    created_at: img.created_at,
                    share_slug: img.share_slug,
                    is_public: img.is_public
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

    const fetchVideoTemplates = async () => {
        setIsLoadingTemplates(true);
        try {
            const { data, error } = await supabaseClient
                .from('video_templates')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setVideoTemplates(data || []);
        } catch (err) {
            console.error('Error fetching video templates:', err);
        } finally {
            setIsLoadingTemplates(false);
        }
    };

    useEffect(() => {
        fetchVideoTemplates();
    }, []);

    const fetchCredits = async (uid: string) => {
        if (!uid) return;
        try {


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

    const handleDeleteAccount = async () => {
        try {
            const response = await fetch("/api/user/delete", {
                method: "POST",
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Failed to delete account");
            }

            // Successfully deleted from backend, now sign out locally
            await supabaseClient.auth.signOut();
            window.location.href = "/";
        } catch (err: any) {
            console.error("Account deletion failed:", err);
            alert(`Could not delete account: ${err.message}`);
            throw err; // Re-throw for the modal to handle state
        }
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
            <div className="fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center">
                <div className="animate-pulse">
                    <Image
                        src="/icon2.webp"
                        alt="Ore loader"
                        width={50}
                        height={50}
                        priority
                    />
                </div>
            </div>
        );
    }

    if (isExtracting) {
        return (
            <div className="fixed inset-0 z-50 bg-white">
                <ExtractingAssets
                    extractionUrl={extractionUrl}
                    onDataReady={handleDataReady}
                    onComplete={handleExtractionComplete}
                />
            </div>
        );
    }

    if (isTeamEmpty) {
        return (
            <div className="h-screen w-full bg-white overflow-hidden relative">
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
                    <div className="fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center animate-out fade-out duration-500 fill-mode-forwards">
                        <div className="animate-pulse">
                            <Image src="/icon2.webp" alt="Ore loader" width={50} height={50} />
                        </div>
                    </div>
                )}
            </div>
        );
    }

    const handleDownloadMP4 = async (vid: any) => {
        if (credits < 1) {
            setRequiredCreditsForAction(1);
            setIsOutOfCreditsOpen(true);
            return;
        }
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
                    width: vid.dimensions?.includes("(9:16)") ? 1080 : vid.dimensions?.includes("(1:1)") ? 1080 : vid.dimensions?.includes("(4:5)") ? 1080 : vid.dimensions?.includes("(21:9)") ? 1920 : 1920,
                    height: vid.dimensions?.includes("(9:16)") ? 1920 : vid.dimensions?.includes("(1:1)") ? 1080 : vid.dimensions?.includes("(4:5)") ? 1350 : vid.dimensions?.includes("(21:9)") ? 822 : 1080
                })
            });

            if (!response.ok) {
                const err = await response.json();
                if (response.status === 402) {
                    setIsOutOfCreditsOpen(true);
                }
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
        <div className="flex h-screen bg-white text-black overflow-hidden">
            {/* Left Sidebar Section */}
            {!isExtracting && (
                <div
                    className={`flex flex-col bg-[#f4f4f4] h-full transition-all duration-200 ease-in-out ${isSidebarOpen ? "w-[240px]" : "w-[66px]"
                        }`}
                >
                    {/* Header */}
                    <div className={`flex items-center gap-3 px-4 h-[60px] flex-shrink-0 ${!isSidebarOpen && "justify-center"}`}>
                        {isSidebarOpen ? (
                            <>
                                <button
                                    onClick={handleBackToPersonal}
                                    className="p-0"
                                >
                                    <Image
                                        src="/icon2.webp"
                                        alt="Ore logo"
                                        width={28}
                                        height={28}
                                    />
                                </button>
                                <span className="text-black/30 text-md">/</span>
                                <div className="flex-1 flex items-center gap-2 group justify-start overflow-hidden rounded-md px-1 py-1.5 transition-all duration-200">
                                    <span className="text-sm font-medium text-black/90 truncate font-archivo">
                                        {activeTeamId === null ? "Personal" : `Team ${userTeams.find(t => t.id === activeTeamId)?.name || ""}`}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="p-2.5 hover:bg-black/5 rounded-md transition-colors duration-300 text-black/50 hover:text-black"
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
                                    src="/icon2.webp"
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
                                icon={<LayoutDashboard className="w-[16px] h-[16px]" />}
                                label="Get Started"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                onClick={() => {
                                    setActiveSidebarTab("overview");
                                    router.push(getNavigationPath("overview"), { scroll: false });
                                }}
                            />
                            <SidebarTab
                                id="images"
                                icon={<LucideImage className="w-[16px] h-[16px]" />}
                                label="Images"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                onClick={() => {
                                    setActiveSidebarTab("images");
                                    setIsVideoMode(false);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("images"), { scroll: false });
                                }}
                            />
                            <SidebarTab
                                id="videos"
                                icon={<Video className="w-[16px] h-[16px]" />}
                                label="Videos"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                showStarterTag={true}
                                onClick={() => {
                                    if (currentPlanId === 'free') {
                                        setIsPricingOpen(true);
                                        return;
                                    }
                                    setActiveSidebarTab("videos");
                                    setIsVideoMode(true);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("videos"), { scroll: false });
                                }}
                            />

                            <SidebarTab
                                id="ideas"
                                icon={<Lightbulb className="w-[16px] h-[16px]" />}
                                label="Ideas"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                onClick={() => {
                                    setActiveSidebarTab("ideas");
                                    setIsVideoMode(false);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("ideas"), { scroll: false });
                                }}
                            />
                            <SidebarTab
                                id="curated"
                                icon={<Star className="w-[16px] h-[16px]" />}
                                label="Curated Aesthetics"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                onClick={() => {
                                    setActiveSidebarTab("curated");
                                    setIsVideoMode(false);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("curated"), { scroll: false });
                                }}
                            />
                            <SidebarTab
                                id="ad-library"
                                icon={<LayoutTemplate className="w-[16px] h-[16px]" />}
                                label="Ad Library"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                onClick={() => {
                                    setActiveSidebarTab("ad-library");
                                    setIsVideoMode(false);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("ad-library"), { scroll: false });
                                }}
                            />
                            <SidebarTab
                                id="video-templates"
                                icon={<Clapperboard className="w-[16px] h-[16px]" />}
                                label="Motion Styles"
                                isExpanded={isSidebarOpen}
                                activeTab={activeSidebarTab}
                                showStarterTag={true}
                                onClick={() => {
                                    if (currentPlanId === 'free') {
                                        setIsPricingOpen(true);
                                        return;
                                    }
                                    setActiveSidebarTab("video-templates");
                                    setIsVideoMode(false);
                                    setIsAnimationMode(false);
                                    router.push(getNavigationPath("video-templates"), { scroll: false });
                                }}
                            />


                        </div>

                        <div className="h-[1px] bg-black/5 mx-2 my-4" />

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
                                    router.push(getNavigationPath("uploads"), { scroll: false });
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
                                    router.push(getNavigationPath("brand_details"), { scroll: false });
                                }}
                            />
                        </div>
                    </div>

                    {/* Footer Nav */}
                    <div className={`px-2 py-3 border-t border-black/5 space-y-1 ${!isSidebarOpen && "flex flex-col items-center"}`}>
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
                                className={`flex items-center transition-all duration-200 group text-black/50 hover:bg-black/5 hover:text-black ${isSidebarOpen ? "w-full px-5 py-[10px] rounded-lg justify-between" : "w-9 h-9 rounded-md justify-center mx-auto"
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <DiscordIcon className="w-[16px] h-[16px] text-black/50 group-hover:text-black" />
                                    {isSidebarOpen && <span className="text-[14px] font-medium font-archivo">Discord</span>}
                                </div>
                                {isSidebarOpen && <ArrowUpRight className="w-3.5 h-3.5 text-black/20 group-hover:text-black transition-colors" />}
                            </button>
                            {!isSidebarOpen && (
                                <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1 bg-white border border-black/5 text-black text-[12px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-[999] translate-x-[-10px] group-hover/tooltip:translate-x-0 font-archivo shadow-xs">
                                    Discord
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Right Main Section */}
            <div className={`flex-1 flex flex-col bg-white relative transition-all duration-200 ease-in-out ${!isSidebarOpen ? "" : ""}`}>
                {/* Header/Top Bar */}
                {!isExtracting && !isTeamEmpty && (
                    <div className="relative z-[200] flex items-center justify-between pl-4 pr-3 pt-1 pb-1 bg-[#f4f4f4]">
                        <div className="flex items-center gap-4" id="workspace-selector">
                            {!isSidebarOpen && (
                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="p-2.5 hover:bg-black/5 rounded-md transition-colors text-black/50 hover:text-black"
                                >
                                    <PanelLeft className="w-4 h-4" />
                                </button>
                            )}
                            {/* Workspace Selector */}
                            {workspaces.length > 0 && (
                                <div className="relative" ref={workspaceRef}>
                                    <button
                                        onClick={() => setIsWorkspaceSelectorOpen(!isWorkspaceSelectorOpen)}
                                        className="flex items-center gap-3 px-4 py-2 bg-white border border-black/10 rounded-lg hover:bg-black/5 transition-all group"
                                    >
                                        {selectedWorkspace?.logo ? (
                                            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center bg-black/5 p-0.5">
                                                <img src={selectedWorkspace.logo} alt="" className="w-full h-full object-contain" />
                                            </div>
                                        ) : (
                                            <Globe className="w-4 h-4 text-[#C68E17]" />
                                        )}
                                        <span className="text-sm font-archivo text-black max-w-[150px] truncate">
                                            {selectedWorkspace?.url.replace(/^https?:\/\//, "").replace(/\/$/, "") || "Select Workspace"}
                                        </span>
                                        <ChevronDown className={`w-4 h-4 text-black/30 transition-transform duration-200 ${isWorkspaceSelectorOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    {isWorkspaceSelectorOpen && (
                                        <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-black/10 rounded-lg shadow-lg z-50 overflow-hidden">
                                            <div className="px-3 py-0 border-b border-black/5 mb-1">
                                                <span className="text-[8px] font-bold text-black/40 uppercase tracking-wider">Your Workspaces</span>
                                            </div>
                                            <div className="max-h-60 overflow-y-auto custom-scrollbar p-1 space-y-1">
                                                {workspaces.map((ws) => (
                                                    <button
                                                        key={ws.id}
                                                        onClick={() => {
                                                            setIsWorkspaceSelectorOpen(false);
                                                            router.push(activeTeamId ? `/team/${activeTeamId}/brand/${ws.id}` : `/brand/${ws.id}`);
                                                        }}
                                                        className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-black/5 rounded-sm transition-colors text-left ${id === ws.id ? "bg-black/5" : ""}`}
                                                    >
                                                        {ws.logo ? (
                                                            <div className="w-6 h-6 rounded overflow-hidden flex items-center justify-center bg-black/5 p-0.5 flex-shrink-0">
                                                                <img src={ws.logo} alt="" className="w-full h-full object-contain" />
                                                            </div>
                                                        ) : (
                                                            <div className="w-6 h-6 bg-black/5 rounded flex items-center justify-center flex-shrink-0">
                                                                <Globe className="w-3.5 h-3.5 text-black/30" />
                                                            </div>
                                                        )}
                                                        <div className="flex-1 flex flex-col min-w-0 pr-4">
                                                            <span className="text-[12px] font-archivo text-black truncate font-medium">{ws.title}</span>
                                                            <span className="text-[10px] font-archivo text-black/40 truncate">{ws.url.replace(/^https?:\/\//, "")}</span>
                                                        </div>
                                                        {activeTeamId === null && userTeams.length > 0 && ws.id && (
                                                            <div
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setMoveTeamBrandId(ws.id);
                                                                    setIsWorkspaceSelectorOpen(false);
                                                                }}
                                                                className="flex-shrink-0 text-[9px] font-semibold text-[#C68E17] hover:text-white transition-colors cursor-pointer border border-[#C68E17]/20 bg-[#C68E17]/10 px-1.5 py-0.5 rounded hover:bg-[#C68E17]"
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
                                                                className="flex-shrink-0 text-[9px] font-semibold text-[#C68E17] hover:text-white transition-colors cursor-pointer border border-[#C68E17]/20 bg-[#C68E17]/10 px-1.5 py-0.5 rounded hover:bg-[#C68E17]"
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
                                className="flex items-center gap-2 px-3 py-[6px] bg-white border border-black/10 rounded-lg hover:bg-black/5 transition-colors"
                            >
                                <Coins className="w-3.5 h-3.5 text-black" />
                                <div className="flex items-center gap-1 font-archivo text-sm">
                                    <span className="font-semibold text-black">{credits}</span>
                                    <span className="text-[#888]">credits</span>
                                </div>
                            </button>
                            {isAdmin && (
                                <button
                                    type="button"
                                    onClick={() => setIsCreateNewOpen(true)}
                                    className="flex items-center gap-1 font-archivo text-white text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>New Brand</span>
                                </button>
                            )}
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setIsProfileOpen((prev) => !prev)}
                                    className="h-9 w-9 mt-2 rounded-full overflow-hidden border border-black/10 bg-white"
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
                                    <div className="absolute right-0 mt-3 w-72 rounded-xl border border-black/10 bg-white shadow-lg transition duration-150 ease-out origin-top-right opacity-100 scale-100 z-[150]">
                                        <div className="px-4 py-3 border-b border-black/10">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <div className="font-archivo text-sm font-semibold text-black">{userName}</div>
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
                                                        className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                    >
                                                        <Cog className="w-4 h-4 text-black/50" /> Team Settings
                                                    </button>
                                                )
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsAccountOpen(true);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                >
                                                    <Cog className="w-4 h-4 text-black/50" /> Account Settings
                                                </button>
                                            )}
                                            {activeTeamId && isAdmin && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsManageTeamOpen(true);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                >
                                                    <Kanban className="w-4 h-4 text-black/50" /> Manage Members
                                                </button>
                                            )}

                                            <div className="relative group">
                                                {userTeams.length > 0 ? (
                                                    <div className="w-full flex items-center justify-between px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left cursor-default">
                                                        <div className="flex items-center gap-3">
                                                            <UsersRound className="w-4 h-4 text-black/50" /> Switch Team
                                                            <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[9px] font-medium uppercase tracking-tight">
                                                                SCALE
                                                            </span>
                                                        </div>

                                                        <ChevronRight className="w-4 h-4 text-black/50" />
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
                                                            className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                        >
                                                            <div className="flex items-center justify-between w-full">
                                                                <div className="flex items-center gap-3">
                                                                    <UsersRound className="w-4 h-4 text-black/50" /> Invite Team
                                                                </div>
                                                                <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-white text-[9px] font-medium uppercase tracking-tight">
                                                                    SCALE
                                                                </span>
                                                            </div>
                                                        </button>
                                                    )
                                                )}

                                                {userTeams.length > 0 && (
                                                    <div className="absolute right-full top-0 mr-1 w-56 rounded-lg border border-black/5 bg-white shadow-[0_0_40px_rgba(0,0,0,0.1)] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto transition-all duration-200 z-50 overflow-hidden">
                                                        <div className="px-3 py-2 pb-0 bg-[#fbfbfb] border-b border-black/5">
                                                            <div className="text-[9px] font-semibold text-black/40 font-archivo uppercase tracking-wider mb-1">Your Teams</div>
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
                                                                }}
                                                                className="w-full flex items-center justify-between gap-3 px-2 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                            >
                                                                <div className="flex items-center gap-3 truncate">
                                                                    <div className="w-5 h-5 rounded-md bg-[#fbfbfb] border border-black/5 flex items-center justify-center shrink-0">
                                                                        <UsersRound className="w-3 h-3 text-black/40" />
                                                                    </div>
                                                                    <span className="truncate">Personal Workspace</span>
                                                                </div>
                                                                {activeTeamId === null && <Check className="w-4 h-4 text-[#c68e17] shrink-0" />}
                                                            </button>
                                                            <div className="h-[1px] bg-black/5 my-1 mx-1" />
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
                                                                    className="w-full flex items-center justify-between gap-3 px-2 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                                >
                                                                    <div className="flex items-center gap-3 truncate">
                                                                        <div className="w-5 h-5 rounded-md bg-[#fbfbfb] border border-black/5 flex items-center justify-center shrink-0">
                                                                            <UsersRound className="w-3 h-3 text-black/40" />
                                                                        </div>
                                                                        <span className="truncate">{team.name}</span>
                                                                    </div>
                                                                    {activeTeamId === team.id && <Check className="w-4 h-4 text-[#c68e17] shrink-0" />}
                                                                </button>
                                                            ))}
                                                            {isAdmin && (
                                                                <>
                                                                    <div className="h-[1px] bg-black/5 my-1 mx-1" />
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
                                                                        className="w-full flex items-center justify-center gap-2 px-2 rounded-md py-2 mt-1 font-archivo text-xs text-black hover:bg-black/5 transition-colors text-center"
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
                                                    className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                                >
                                                    <CreditCard className="w-4 h-4 text-black/50" /> Manage Subscription
                                                </button>
                                            )}


                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    setIsUsageOpen(true);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-black hover:bg-black/5 transition-colors text-left"
                                            >
                                                <BarChart3 className="w-4 h-4 text-black/50" /> Usage
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleSignOut}
                                                className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-[#e54646] hover:bg-red-500/10 transition-colors text-left"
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
                    <div className="flex-1 relative overflow-hidden h-full bg-[#f4f4f4]">
                        {/* Floating Search Bar */}
                        {(activeSidebarTab === "images" || activeSidebarTab === "videos") && (images.length > 0 || videos.length > 0) && (
                            <div className="absolute top-0 right-0 z-[100] flex items-center gap-2 pl-2 pr-3 py-2 bg-[#f4f4f4] rounded-bl-2xl">
                                <div className="flex items-center gap-2 bg-white border border-black/5 rounded-lg px-4 py-2 w-72 transition-all duration-300 focus-within:ring-1 focus-within:ring-[#C68E17]/20 focus-within:border-[#C68E17]/30">
                                    <Search className="w-4 h-4 text-black/30" />
                                    <input
                                        type="text"
                                        placeholder={`Search your ${activeSidebarTab}...`}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="bg-transparent border-none outline-none text-[13px] font-archivo w-full text-black placeholder:text-black/25"
                                    />
                                </div>
                                <div className="relative" ref={searchDropdownRef}>
                                    <button
                                        onClick={() => setIsSearchDropdownOpen(!isSearchDropdownOpen)}
                                        className="p-2 hover:bg-black/5 rounded-lg transition-all duration-200 text-black/50 hover:text-black"
                                    >
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>

                                    {isSearchDropdownOpen && (
                                        <div className="absolute right-0 mt-1 w-40 bg-white border border-black/5 rounded-lg shadow-2xl overflow-hidden z-[110]">
                                            <div className="p-1">
                                                {activeSidebarTab !== "videos" && (
                                                    <>
                                                        <button
                                                            onClick={handleDownloadAll}
                                                            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[13px] text-black hover:bg-black/5 transition-colors text-left font-archivo"
                                                        >
                                                            <Download className="w-3.5 h-3.5 text-black/50" />
                                                            Download All
                                                        </button>
                                                    </>
                                                )}
                                                <button
                                                    onClick={handleDeleteAll}
                                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[13px] text-red-500 hover:bg-red-500/10 transition-colors text-left font-archivo"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5 text-red-500/50" />
                                                    Delete All
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="absolute inset-0 overflow-y-auto scroll-hidden p-0 md:p-4 pb-48 bg-white rounded-tl-[24px]">
                            {activeSidebarTab === "overview" ? (
                                <div className="max-w-5xl mx-auto p-4 md:p-8 md:pt-4 space-y-12">
                                    <div className="space-y-1 mb-8">
                                        <h1 className="text-2xl font-playfair font-medium text-black">Get Started</h1>
                                        <p className="text-sm text-black/50 font-archivo">Discover what you can create with your brand</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {/* Ad Library - Large Card */}
                                        <div
                                            onClick={() => setActiveSidebarTab("ad-library")}
                                            className="md:col-span-2 h-66 bg-white border border-black/10 rounded-xl p-0 flex flex-col md:flex-row group overflow-hidden"
                                        >
                                            <div className="flex-1 flex flex-col justify-end pl-6 pb-6 space-y-4 relative z-10">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-1 text-black/40 text-xs font-archivo">
                                                        <LayoutTemplate className="w-3 h-3" /> Ad Library
                                                    </div>
                                                    <h2 className="text-2xl font-playfair font-medium text-black">
                                                        Recreate ads from top <span className="text-[#C68E17]">brands</span>
                                                    </h2>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-black/50 font-archivo text-sm group-hover:text-[#C68E17] transition-colors mt-4 cursor-pointer">
                                                    Browse <ArrowRight className="w-4 h-4" />
                                                </div>
                                            </div>

                                            <div className="flex-1 flex gap-1 h-full overflow-hidden">
                                                <div className="flex-1 flex flex-col gap-1 -translate-y-8">
                                                    <img src="/uploads/software/1238141341576372.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/education/1000144255862341.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                                <div className="flex-1 flex flex-col gap-1">
                                                    <img src="/uploads/finance/1114771890778114.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/activewear/1467633874982194.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                                <div className="flex-1 flex flex-col gap-1 -translate-y-10">
                                                    <img src="/uploads/software/1413754367167994.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/software/1906726983537035.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Create Content Card */}
                                        <div
                                            className="bg-white rounded-xl p-8 flex flex-col items-start text-left justify-center group"
                                        >
                                            <div className="w-full">
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl font-archivo font-medium text-black">Create images</span>
                                                        <img src="/uploads/Image.svg" className="w-6 h-6" />
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl font-archivo font-medium text-black">videos</span>
                                                        <img src="/uploads/Video.svg" className="w-6 h-6" />
                                                        <span className="text-xl font-archivo font-medium text-black">&</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl font-archivo font-medium text-black">motion</span>
                                                        <img src="/uploads/animation.svg" className="w-6 h-6" />
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl font-archivo font-medium text-black">in seconds.</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Brand Card */}
                                        <div
                                            onClick={() => setActiveSidebarTab("brand")}
                                            className="bg-white border border-black/10 rounded-xl p-4 flex flex-col group"
                                        >
                                            <div className="flex-1 flex items-center justify-start pb-4">
                                                <div className="w-full h-[120px] bg-[#f9f9f9] rounded-lg flex items-center justify-center p-2 border border-black/5">
                                                    {brandData?.logo_url ? (
                                                        <img src={brandData.logo_url} className="max-w-full max-h-full object-contain" alt="Logo" />
                                                    ) : (
                                                        <div className="text-black/30 font-archivo text-xs uppercase tracking-widest">No Logo</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-1.5 text-black/40 text-xs font-archivo">
                                                        <SwatchBook className="w-3 h-3" /> Brand
                                                    </div>
                                                    <h3 className="text-2xl font-playfair font-medium text-black">
                                                        {(brandData?.site_url || "Your Brand").replace(/^https?:\/\//, "").replace(/\/$/, "")}
                                                    </h3>
                                                </div>
                                                <div className="flex gap-1">
                                                    {brandData?.colors?.slice(0, 3).map((c: string, idx: number) => (
                                                        <div key={idx} className="w-8 h-8 rounded-sm border border-black/5" style={{ backgroundColor: c }} />
                                                    ))}
                                                    {brandData?.colors && brandData.colors.length > 3 && (
                                                        <div className="w-8 h-8 rounded-sm bg-black/5 flex items-center justify-center text-[10px] font-bold text-black/40 border border-black/5">
                                                            +{brandData.colors.length - 3}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex  mt-4 items-center gap-1.5 text-black/50 font-archivo text-sm group-hover:text-[#C68E17] transition-colors cursor-pointer">
                                                    See details <ArrowRight className="w-3.5 h-3.5" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Ideas Card - Original Design, Beside Brand */}
                                        <div
                                            onClick={() => setActiveSidebarTab("ideas")}
                                            className="md:col-span-2 bg-white border border-black/10 rounded-xl p-4 space-y-10 group"
                                        >
                                            <div className="flex flex-col gap-6">
                                                <div className="grid grid-cols-2 gap-2 shrink-0">
                                                    {[
                                                        { icon: <Hash className="w-5 h-5" />, label: "Social Media" },
                                                        { icon: <Megaphone className="w-5 h-5" />, label: "Advertising" },
                                                        { icon: <Package className="w-5 h-5" />, label: "Product Shot" },
                                                        { icon: <FileText className="w-5 h-5" />, label: "Blog & Content" }
                                                    ].map((item, i) => (
                                                        <div key={i} className="bg-[#fafafa] border border-black/5 p-3 rounded-lg flex flex-col gap-2">
                                                            <div className="text-black/50 transition-colors">{item.icon}</div>
                                                            <div className="text-xs font-archivo font-medium text-black/60 capitalize">{item.label}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-1 text-black/30 text-xs font-archivo">
                                                        <Lightbulb className="w-3 h-3" />
                                                        Ideas
                                                    </div>
                                                    <h3 className="text-2xl font-playfair font-medium text-black mb-4">30+ creative concepts to explore</h3>
                                                    <div className="flex items-center gap-1.5 text-black/50 font-archivo text-sm group-hover:text-[#C68E17] transition-colors cursor-pointer">
                                                        Start generating <ArrowRight className="w-3.5 h-3.5" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Curated Aesthetics Card - Full Width at the bottom */}
                                        <div
                                            onClick={() => setActiveSidebarTab("curated")}
                                            className="md:col-span-3 h-66 bg-white border border-black/10 rounded-xl p-0 flex flex-col md:flex-row group overflow-hidden"
                                        >
                                            <div className="flex-1 flex flex-col justify-end pl-6 pb-6 space-y-4 relative z-10">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-1 text-black/40 text-xs font-archivo">
                                                        <Sparkles className="w-3 h-3" /> Curated Aesthetics
                                                    </div>
                                                    <h2 className="text-2xl font-playfair font-medium text-black">
                                                        Apply premium <span className="text-[#C68E17]">aesthetic styles</span>
                                                    </h2>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-black/50 font-archivo text-sm group-hover:text-[#C68E17] transition-colors mt-4 cursor-pointer">
                                                    Browse styles <ArrowRight className="w-4 h-4" />
                                                </div>
                                            </div>

                                            <div className="flex-1 flex gap-1 h-full overflow-hidden">
                                                <div className="flex-1 flex flex-col gap-1 -translate-y-4">
                                                    <img src="/uploads/risograph.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/vaporwave.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                                <div className="flex-1 flex flex-col gap-1 -translate-y-12">
                                                    <img src="/uploads/psychedelic.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/ukiyo.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                                <div className="flex-1 flex flex-col gap-1 -translate-y-8">
                                                    <img src="/uploads/vintage.webp" className="w-full h-auto object-cover rounded-sm" />
                                                    <img src="/uploads/blueprint.webp" className="w-full h-auto object-cover rounded-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : activeSidebarTab === "uploads" ? (() => {
                                // Collect all unique uploaded/reference images
                                const uploadedImages = Array.from(new Set(
                                    images.flatMap(img => img.reference_assets || []).filter(Boolean)
                                ));
                                const totalCount = uploadedImages.length;
                                const estimatedSizeMB = (totalCount * 0.15).toFixed(1);

                                return (
                                    <div className="w-full h-full overflow-y-auto scroll-hidden">
                                        <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-8">
                                            {/* Header */}
                                            <div className="flex items-center justify-end">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-3 text-black/50 font-archivo text-xs">
                                                        <span>{totalCount} image{totalCount !== 1 ? 's' : ''}</span>
                                                        <span className="w-[3px] h-[3px] rounded-full bg-black/20" />
                                                        <span>~{estimatedSizeMB} MB</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {totalCount === 0 ? (
                                                <div className="flex flex-col items-center justify-center py-12 text-center space-y-0">
                                                    <div className="w-40 h-40 flex items-center justify-center">
                                                        <div className="relative w-full h-full">
                                                            <Image src="/uploads/noresults.svg" alt="No results" fill className="object-contain" />
                                                        </div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <h3 className="text-lg font-archivo font-medium text-black/40">No uploads yet</h3>
                                                        <p className="text-sm text-black/30 max-w-xs">Images you upload as references for generation will appear here.</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
                                                    {uploadedImages.map((img, i) => (
                                                        <div
                                                            key={i}
                                                            className="group relative rounded-lg overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm cursor-pointer"
                                                        >
                                                            <div onClick={() => setSelectedImageForExpand(img)}>
                                                                <img
                                                                    src={img}
                                                                    alt={`Upload ${i + 1}`}
                                                                    className="w-full h-auto transition-transform duration-500"
                                                                />
                                                            </div>

                                                            {/* Hover Overlay */}
                                                            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                                                                <div className="relative group/tooltip">
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setSelectedImages(prev => prev.includes(img) ? prev : [...prev, img]);
                                                                            setActiveSidebarTab("images");
                                                                            router.push(getNavigationPath("images"), { scroll: false });
                                                                        }}
                                                                        className="p-2 bg-[#C68E17] hover:bg-[#b07d14] cursor-pointer rounded-md text-white transition-colors"
                                                                    >
                                                                        <Plus className="w-4 h-4" />
                                                                    </button>
                                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 font-archivo">
                                                                        Add to Prompt
                                                                    </div>
                                                                </div>

                                                                <div className="relative group/tooltip">
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setImages(prev => prev.map(item => ({
                                                                                ...item,
                                                                                reference_assets: item.reference_assets?.filter(a => a !== img)
                                                                            })));
                                                                        }}
                                                                        className="p-2 bg-red-500 hover:bg-red-600 cursor-pointer rounded-md text-white transition-colors"
                                                                    >
                                                                        <Trash2 className="w-4 h-4" />
                                                                    </button>
                                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 font-archivo">
                                                                        Delete
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })() : activeSidebarTab === "brand" ? (
                                <div className="w-full max-w-3xl mx-auto p-4 md:p-6 space-y-6">
                                    {brandData ? (
                                        <div className="space-y-16">
                                            {/* Identity Section */}
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-2xl font-playfair font-medium text-black">Brand Identity</h2>
                                                    <button
                                                        onClick={handleExportBrandKit}
                                                        className="flex items-center gap-2 px-4 py-2 bg-[#C68E17] text-white rounded-lg text-sm font-medium hover:bg-[#b07d14] transition-all"
                                                    >
                                                        Export Brand Kit
                                                    </button>
                                                </div>
                                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                                    <div className="w-full md:w-[200px] rounded-lg flex items-center justify-center p-2 border border-black/5 group relative overflow-hidden bg-[#fbfbfb]">
                                                        {brandData.logo_url ? (
                                                            <>
                                                                <img src={brandData.logo_url} alt="Logo" className="max-w-full max-h-full object-contain relative z-10" />
                                                                <div className="absolute inset-0 bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20 backdrop-blur-xl">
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
                                                            <div className="text-black/30 font-archivo text-xs uppercase tracking-widest relative z-10">Asset Missing</div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 space-y-6">
                                                        <div className="space-y-2 group">
                                                            <div className="flex items-center gap-2">
                                                                <a
                                                                    href={brandData.site_url?.startsWith('http') ? brandData.site_url : `https://${brandData.site_url}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="group/link inline-flex items-center gap-1.5 text-md font-archivo font-medium text-black hover:text-[#C68E17] transition-all tracking-tight"
                                                                >
                                                                    {brandData.site_url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                                                                    <ArrowUpRight className="w-4 h-4 text-black/20 opacity-0 group-hover/link:opacity-100 group-hover/link:text-[#888] transition-all transform translate-y-1 -translate-x-1 group-hover/link:translate-y-0 group-hover/link:translate-x-0" />
                                                                </a>
                                                            </div>
                                                            {editingSection === 'summary' ? (
                                                                <div className="space-y-2">
                                                                    <textarea
                                                                        className="w-full text-sm font-archivo p-3 rounded-lg border border-black/10 focus:border-black/20 outline-none min-h-[80px] bg-[#fbfbfb]"
                                                                        value={editValue}
                                                                        onChange={(e) => setEditValue(e.target.value)}
                                                                        maxLength={200}
                                                                        autoFocus
                                                                    />
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="flex items-center gap-2">
                                                                            <button
                                                                                onClick={() => updateBrandDetail('summary', editValue)}
                                                                                className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                            >
                                                                                Save
                                                                            </button>
                                                                            <button
                                                                                onClick={() => setEditingSection(null)}
                                                                                className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                            >
                                                                                Cancel
                                                                            </button>
                                                                        </div>
                                                                        {brandError && editingSection === 'summary' && (
                                                                            <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <p className="text-sm font-medium text-black/60 max-w-lg font-archivo relative">
                                                                    {brandData.summary || "No description available."}
                                                                    {isAdmin && (
                                                                        <button
                                                                            onClick={() => {
                                                                                setEditingSection('summary');
                                                                                setEditValue(brandData.summary || "");
                                                                            }}
                                                                            className="inline-flex ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                        >
                                                                            <Pencil className="w-3 h-3" />
                                                                        </button>
                                                                    )}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="space-y-2 group">
                                                            <div className="flex items-center gap-2">
                                                                <div className="text-[11px] font-semibold text-black/40 uppercase font-archivo">Tagline</div>
                                                                {isAdmin && editingSection !== 'tagline' && (
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingSection('tagline');
                                                                            setEditValue(brandData.tagline || "");
                                                                        }}
                                                                        className="p-1 opacity-0 group-hover:opacity-100 text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                    >
                                                                        <Pencil className="w-3 h-3" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            {editingSection === 'tagline' ? (
                                                                <div className="space-y-2">
                                                                    <input
                                                                        type="text"
                                                                        className="w-full text-sm font-archivo px-3 py-2 rounded-md border border-black/10 focus:border-black/20 outline-none bg-[#fbfbfb]"
                                                                        value={editValue}
                                                                        onChange={(e) => setEditValue(e.target.value)}
                                                                        maxLength={150}
                                                                        autoFocus
                                                                    />
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="flex items-center gap-2">
                                                                            <button
                                                                                onClick={() => updateBrandDetail('tagline', editValue)}
                                                                                className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                            >
                                                                                Save
                                                                            </button>
                                                                            <button
                                                                                onClick={() => setEditingSection(null)}
                                                                                className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                            >
                                                                                Cancel
                                                                            </button>
                                                                        </div>
                                                                        {brandError && editingSection === 'tagline' && (
                                                                            <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <div className="text-sm text-black/70 font-archivo font-medium italic">
                                                                    {brandData.tagline ? `"${brandData.tagline}"` : "No tagline defined."}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Design Language Section */}
                                            <div className="space-y-8">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-2xl font-playfair font-medium text-black">Design Language</h2>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                    {/* LEFT COLUMN: Colors & Fonts */}
                                                    <div className="space-y-8">
                                                        <div className="space-y-4 group">
                                                            <div className="flex items-center gap-2">
                                                                <div className="text-[11px] font-semibold text-black/40 uppercase font-archivo">Brand Colors</div>
                                                                {isAdmin && editingSection !== 'colors' && (
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingSection('colors');
                                                                            setEditValue([...(brandData.colors || [])]);
                                                                        }}
                                                                        className="p-1 opacity-0 group-hover:opacity-100 text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                    >
                                                                        <Pencil className="w-3 h-3" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {editingSection === 'colors' ? (
                                                                    <div className="w-full space-y-3">
                                                                        <div className="flex flex-wrap gap-2">
                                                                            {editValue.map((color: string, idx: number) => (
                                                                                <div key={idx} className="w-12 h-12 rounded-md border border-black/5 relative cursor-pointer overflow-hidden" style={{ backgroundColor: color }}>
                                                                                    <input
                                                                                        type="color"
                                                                                        value={color}
                                                                                        onChange={(e) => {
                                                                                            const newColors = [...editValue];
                                                                                            newColors[idx] = e.target.value;
                                                                                            setEditValue(newColors);
                                                                                        }}
                                                                                        className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
                                                                                    />
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex items-center gap-2">
                                                                                <button
                                                                                    onClick={() => updateBrandDetail('colors', editValue)}
                                                                                    className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                                >
                                                                                    Save
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setEditingSection(null);
                                                                                        setBrandError(null);
                                                                                    }}
                                                                                    className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                                >
                                                                                    Cancel
                                                                                </button>
                                                                            </div>
                                                                            {brandError && editingSection === 'colors' && (
                                                                                <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    brandData.colors?.map((color: string, idx: number) => (
                                                                        <div key={idx} className="group relative">
                                                                            <div
                                                                                className="w-12 h-12 rounded-md border border-black/5"
                                                                                style={{ backgroundColor: color }}
                                                                            />
                                                                        </div>
                                                                    ))
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-4 group">
                                                            <div className="flex items-center gap-2">
                                                                <div className="text-[11px] font-semibold text-black/40 uppercase font-archivo">Typography</div>
                                                                {isAdmin && editingSection !== 'fonts' && (
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingSection('fonts');
                                                                            setEditValue([...(brandData.fonts || [])]);
                                                                        }}
                                                                        className="p-1 opacity-0 group-hover:opacity-100 text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                    >
                                                                        <Pencil className="w-3 h-3" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {editingSection === 'fonts' ? (
                                                                    <div className="w-full space-y-3">
                                                                        <div className="flex flex-wrap gap-2">
                                                                            {editValue.map((font: string, idx: number) => (
                                                                                <div key={idx} className="flex items-center gap-1.5 border border-black/10 bg-white rounded-lg px-2 py-1">
                                                                                    <input
                                                                                        type="text"
                                                                                        value={font}
                                                                                        onChange={(e) => {
                                                                                            const next = [...editValue];
                                                                                            next[idx] = e.target.value;
                                                                                            setEditValue(next);
                                                                                        }}
                                                                                        className="text-[13px] font-archivo text-black border-none outline-none bg-transparent w-24"
                                                                                    />
                                                                                    {editValue.length > 1 && (
                                                                                        <button onClick={() => setEditValue(editValue.filter((_: any, i: number) => i !== idx))} className="text-black/30 hover:text-red-500">
                                                                                            <X className="w-3 h-3" />
                                                                                        </button>
                                                                                    )}
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex items-center gap-2">
                                                                                <button
                                                                                    onClick={() => updateBrandDetail('fonts', editValue)}
                                                                                    className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                                >
                                                                                    Save
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setEditingSection(null);
                                                                                        setBrandError(null);
                                                                                    }}
                                                                                    className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                                >
                                                                                    Cancel
                                                                                </button>
                                                                            </div>
                                                                            {brandError && editingSection === 'fonts' && (
                                                                                <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    brandData.fonts?.map((font: string, idx: number) => (
                                                                        <div key={idx} className="border border-black/5 bg-[#fbfbfb] rounded-lg px-3 py-1.5 flex items-center gap-1">
                                                                            <span className="text-[13px] font-archivo text-black">{font}</span>
                                                                        </div>
                                                                    ))
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* RIGHT COLUMN: Tone & Aesthetic */}
                                                    <div className="space-y-8">
                                                        <div className="space-y-4 group">
                                                            <div className="flex items-center gap-2">
                                                                <div className="text-[11px] font-semibold text-black/40 uppercase font-archivo">Brand Tone</div>
                                                                {isAdmin && editingSection !== 'tone' && (
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingSection('tone');
                                                                            setEditValue([...(brandData.tone || [])]);
                                                                        }}
                                                                        className="p-1 opacity-0 group-hover:opacity-100 text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                    >
                                                                        <Pencil className="w-3 h-3" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {editingSection === 'tone' ? (
                                                                    <div className="w-full space-y-3">
                                                                        <div className="flex flex-wrap gap-1.5">
                                                                            {editValue.map((t: string, idx: number) => (
                                                                                <div key={idx} className="flex items-center gap-1.5 border border-black/10 bg-white rounded-lg px-2 py-1">
                                                                                    <input
                                                                                        type="text"
                                                                                        value={t}
                                                                                        onChange={(e) => {
                                                                                            const next = [...editValue];
                                                                                            next[idx] = e.target.value;
                                                                                            setEditValue(next);
                                                                                        }}
                                                                                        className="text-[13px] font-archivo text-black border-none outline-none bg-transparent w-20 capitalize"
                                                                                    />
                                                                                    {editValue.length > 2 && (
                                                                                        <button onClick={() => setEditValue(editValue.filter((_: any, i: number) => i !== idx))} className="text-black/30 hover:text-red-500">
                                                                                            <X className="w-3 h-3" />
                                                                                        </button>
                                                                                    )}
                                                                                </div>
                                                                            ))}
                                                                            {editValue.length < 5 && (
                                                                                <button
                                                                                    onClick={() => setEditValue([...editValue, "new tone"])}
                                                                                    className="flex items-center gap-1.5 px-3 py-1 text-[12px] font-archivo text-[#C68E17] border border-dashed border-[#C68E17]/30 rounded-lg hover:bg-[#C68E17]/5"
                                                                                >
                                                                                    <Plus className="w-3 h-3" /> Add
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex items-center gap-2">
                                                                                <button
                                                                                    onClick={() => updateBrandDetail('tone', editValue)}
                                                                                    className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                                >
                                                                                    Save
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setEditingSection(null);
                                                                                        setBrandError(null);
                                                                                    }}
                                                                                    className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                                >
                                                                                    Cancel
                                                                                </button>
                                                                            </div>
                                                                            {brandError && editingSection === 'tone' && (
                                                                                <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    brandData.tone?.map((t: string, idx: number) => (
                                                                        <span key={idx} className="px-3 py-1.5 border border-black/5 bg-[#fbfbfb] rounded-lg text-[13px] font-archivo text-black capitalize">
                                                                            {t}
                                                                        </span>
                                                                    ))
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-4 group">
                                                            <div className="flex items-center gap-2">
                                                                <div className="text-[11px] font-semibold text-black/40 uppercase font-archivo">Visual Aesthetic</div>
                                                                {isAdmin && editingSection !== 'aesthetic' && (
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingSection('aesthetic');
                                                                            setEditValue([...(Array.isArray(brandData.aesthetic) ? brandData.aesthetic : [])]);
                                                                        }}
                                                                        className="p-1 opacity-0 group-hover:opacity-100 text-black/60 hover:bg-black/10 rounded-sm p-1"
                                                                    >
                                                                        <Pencil className="w-3 h-3" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {editingSection === 'aesthetic' ? (
                                                                    <div className="w-full space-y-3">
                                                                        <div className="flex flex-wrap gap-1.5">
                                                                            {editValue.map((a: string, idx: number) => (
                                                                                <div key={idx} className="flex items-center gap-1.5 border border-black/10 bg-white rounded-lg px-2 py-1">
                                                                                    <input
                                                                                        type="text"
                                                                                        value={a}
                                                                                        onChange={(e) => {
                                                                                            const next = [...editValue];
                                                                                            next[idx] = e.target.value;
                                                                                            setEditValue(next);
                                                                                        }}
                                                                                        className="text-[13px] font-archivo text-black border-none outline-none bg-transparent w-24 capitalize"
                                                                                    />
                                                                                    {editValue.length > 2 && (
                                                                                        <button onClick={() => setEditValue(editValue.filter((_: any, i: number) => i !== idx))} className="text-black/30 hover:text-red-500">
                                                                                            <X className="w-3 h-3" />
                                                                                        </button>
                                                                                    )}
                                                                                </div>
                                                                            ))}
                                                                            {editValue.length < 5 && (
                                                                                <button
                                                                                    onClick={() => setEditValue([...editValue, "new aesthetic"])}
                                                                                    className="flex items-center gap-1.5 px-3 py-1 text-[12px] font-archivo text-[#C68E17] border border-dashed border-[#C68E17]/30 rounded-lg hover:bg-[#C68E17]/5"
                                                                                >
                                                                                    <Plus className="w-3 h-3" /> Add
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex items-center gap-2">
                                                                                <button
                                                                                    onClick={() => updateBrandDetail('aesthetic', editValue)}
                                                                                    className="flex items-center px-3 py-1.5 bg-[#C68E17] hover:bg-[#b37e15] text-white rounded-md text-xs font-medium"
                                                                                >
                                                                                    Save
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => setEditingSection(null)}
                                                                                    className="flex items-center px-3 py-1.5 border border-black/10 hover:bg-[#fbfbfb] rounded-md text-xs font-medium"
                                                                                >
                                                                                    Cancel
                                                                                </button>
                                                                            </div>
                                                                            {brandError && editingSection === 'aesthetic' && (
                                                                                <span className="text-xs text-red-500 font-archivo font-medium">{brandError}</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    (Array.isArray(brandData.aesthetic) ? brandData.aesthetic : []).map((a: string, idx: number) => (
                                                                        <span key={idx} className="px-3 py-1.5 border border-black/5 bg-[#fbfbfb] rounded-lg text-[13px] font-archivo text-black capitalize">
                                                                            {a}
                                                                        </span>
                                                                    ))
                                                                )}
                                                                {!editingSection && (!brandData.aesthetic || brandData.aesthetic.length === 0) && (
                                                                    <p className="text-[13px] text-black/20 font-archivo italic">No aesthetic tags defined.</p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
                                            <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center border border-black/5">
                                                <SwatchBook className="w-10 h-10 text-black/20" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-xl font-archivo font-medium text-black tracking-tight">No Brand Strategy Loaded</h3>
                                                <p className="text-sm text-black/40 max-w-sm">Connect a website or upload a brand guide to generate on-brand assets.</p>
                                            </div>
                                            <button
                                                onClick={() => setIsLibraryOpen(true)}
                                                className="px-6 py-2.5 bg-[#C68E17] hover:bg-[#b07d14] text-white rounded-lg text-sm font-medium transition-all shadow-md"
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
                                                <h2 className="text-2xl font-playfair font-medium text-black">Creative Ideas</h2>
                                                <p className="text-sm text-black/50 font-archivo">
                                                    Get inspiration for your brand assets across different categories
                                                </p>
                                            </div>
                                        </div>

                                        {/* Content Groups */}
                                        <div className="flex flex-col gap-10 pb-52">
                                            {/* Social Media */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Hash className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Social Media</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                                    {[
                                                        { name: "LinkedIn Post", description: "Professional insights and thought leadership", icon: <Linkedin /> },
                                                        { name: "Instagram Story", description: "Quick vertical content for stories and reels", icon: <Instagram /> },
                                                        { name: "Twitter/X Post", description: "Short updates and punchy brand news", icon: <Twitter /> },
                                                        { name: "YouTube Thumbnail", description: "High-click-through visuals for your videos", icon: <Youtube /> },
                                                        { name: "Facebook Post", description: "Community engagement and visual updates", icon: <Facebook /> },
                                                        { name: "Pinterest Pin", description: "Aesthetic visuals for discovery and inspiration", icon: <Pin /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Advertising */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Megaphone className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Advertising</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                                    {[
                                                        { name: "Display Ad", description: "Standard web banners for advertising networks", icon: <Monitor /> },
                                                        { name: "Social Media Ad", description: "High-conversion sponsored posts for social", icon: <Smartphone /> },
                                                        { name: "Promo Banner", description: "Eye-catching announcements for sales", icon: <Folder /> },
                                                        { name: "Sale Event", description: "Themed visuals for limited-time offers", icon: <Tag /> },
                                                        { name: "Billboard Ad", description: "Large-scale outdoor advertising concepts", icon: <Hash /> },
                                                        { name: "Coupon / Voucher", description: "Digital discounts and reward cards", icon: <Ticket /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Web & Identity */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Globe className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Web & Identity</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Hero Section Design", description: "High-impact headers for your landing page", icon: <LayoutTemplate /> },
                                                        { name: "OG Image", description: "Dynamic thumbnails for link sharing", icon: <LucideImage /> },
                                                        { name: "Logo Change", description: "Refresh your identity with a new mark", icon: <RefreshCw /> },
                                                        { name: "Favicon Set", description: "Complete set of browser icons for your site", icon: <Hash /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Announcement */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Bell className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Announcement</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Product Launch", description: "Exciting reveals for new brand offerings", icon: <Sparkles /> },
                                                        { name: "Event Invite", description: "Professional cards for webinars and meetups", icon: <Calendar /> },
                                                        { name: "Milestone", description: "Celebrating brand growth and achievements", icon: <Star /> },
                                                        { name: "Hiring Poster", description: "Attractive visuals to find your next talent", icon: <UserPlus /> },
                                                        { name: "Coming Soon", description: "Teasers to build hype for future projects", icon: <Clock /> },
                                                        { name: "Seasonal / Holiday", description: "Festive graphics for special occasions", icon: <Gift /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Blog & Content */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <FileText className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Blog & Content</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Blog Hero Image", description: "Main header visuals for your articles", icon: <LucideImage /> },
                                                        { name: "Newsletter Header", description: "Branded mastheads for email campaigns", icon: <Mail /> },
                                                        { name: "Case Study Cover", description: "Professional covers for success stories", icon: <PenTool /> },
                                                        { name: "Podcast Cover", description: "Circular art for your audio content", icon: <Mic /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Quote Card */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Quote className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Quote Card</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Customer Testimonial", description: "Visual quotes from your happy clients", icon: <MessageSquareQuote /> },
                                                        { name: "Thought Leadership", description: "Expert opinions shared visually", icon: <Star /> },
                                                        { name: "Team Spotlight", description: "Showcasing the people behind the brand", icon: <Users /> },
                                                        { name: "Inspirational Quote", description: "Daily motivation in your brand style", icon: <Sparkle /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Infographic */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <BarChart3 className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Infographic</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Data Visualization", description: "Turning complex stats into clear visuals", icon: <Clock /> },
                                                        { name: "Process Explainer", description: "Step-by-step guides for your service", icon: <CheckCircle /> },
                                                        { name: "Comparison Chart", description: "Highlighting your brand's advantages", icon: <Scale /> },
                                                        { name: "Stats Highlight", description: "Quick punchy numbers that impress", icon: <TrendingUp /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); router.push(getNavigationPath("images"), { scroll: false }); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Profile Banner */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Layout className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Profile Banner</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "LinkedIn Banner", description: "Profile header for professional networking", icon: <Linkedin /> },
                                                        { name: "Twitter/X Header", description: "Branded background for your profile", icon: <Twitter /> },
                                                        { name: "YouTube Channel Art", description: "Main banner for your video channel", icon: <Youtube /> },
                                                        { name: "Facebook Cover", description: "The first thing people see on your page", icon: <Facebook /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); router.push(getNavigationPath("images"), { scroll: false }); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Product Shot */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Package className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Product Shot</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Hero Product Shot", description: "Premium studio lighting for your core product", icon: <Maximize /> },
                                                        { name: "Lifestyle Shot", description: "Your product in real-world environments", icon: <Heart /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); router.push(getNavigationPath("images"), { scroll: false }); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Merchandise */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="flex items-center justify-center">
                                                        <Shirt className="w-4 h-4 text-black" />
                                                    </div>
                                                    <h2 className="text-md font-semibold text-black tracking-tight">Merchandise</h2>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                                    {[
                                                        { name: "Streetwear Hoodie", description: "Branded apparel for casual wear", icon: <Shirt /> },
                                                        { name: "Minimalist Tee", description: "Clean, simple t-shirt designs", icon: <Shirt /> },
                                                        { name: "Tote Bag", description: "Eco-friendly branded carry-all bags", icon: <ShoppingBag /> },
                                                        { name: "Cap & Hat", description: "Headwear featuring your brand logo", icon: <Crown /> }
                                                    ].map((tag) => (
                                                        <IdeaTag key={tag.name} name={tag.name} description={tag.description} icon={tag.icon} onClick={(name) => { handleChoiceClick(name); setActiveSidebarTab("images"); router.push(getNavigationPath("images"), { scroll: false }); }} activeIdea={activeIdea} isThinking={isThinking} />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : activeSidebarTab === "curated" ? (
                                <div className="w-full h-full overflow-y-auto scroll-hidden">
                                    <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-8">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-1">
                                                <h2 className="text-2xl font-playfair font-medium text-black">Curated Aesthetics</h2>
                                                <p className="text-sm text-black/50 font-archivo">
                                                    Choose from a curated list of presets to generate brand imagery
                                                </p>
                                            </div>
                                        </div>

                                        {/* Grid */}
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 pb-52">
                                            {aesthetics.map((item, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        handleChoiceClick(item.title, 'aesthetic');
                                                        setActiveSidebarTab("images");
                                                        router.push(getNavigationPath("images"), { scroll: false });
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
                                                            <div className="absolute flex text-center justify-center items-center self-center bottom-[-10px] left-1/2 -translate-x-1/2 px-4 py-2 bg-white rounded-full z-40 border border-black/5">
                                                                <span className="text-black font-archivo text-[11px] font-medium tracking-tight whitespace-nowrap">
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
                                                <h2 className="text-2xl font-playfair font-medium text-black">Ad Library</h2>
                                                <p className="text-sm text-black/50 font-archivo">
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
                                                                className={`px-4 py-1.5 rounded-md text-sm font-archivo transition-colors flex items-center gap-1 ${adLibraryActiveCategory === cat || (cat === "More" && adLibraryData.moreCategories.includes(adLibraryActiveCategory))
                                                                        ? "bg-black/10 text-black"
                                                                        : "text-black/50 hover:text-black hover:bg-black/5"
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
                                                                    <div className="absolute top-full right-0 mt-2 w-42 bg-white rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5 z-50 overflow-hidden py-1 px-1 flex flex-col max-h-[220px] overflow-y-auto scroll-hidden">
                                                                        {adLibraryData.moreCategories.map((moreCat) => (
                                                                            <button
                                                                                key={moreCat}
                                                                                onClick={() => {
                                                                                    setAdLibraryActiveCategory(moreCat);
                                                                                    setIsAdLibraryMoreOpen(false);
                                                                                }}
                                                                                className="w-full text-left px-4 py-1.5 text-sm font-archivo text-black/80 hover:bg-black/5 rounded-lg transition-colors"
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
                                                                    setInput(getAdLibraryPrompt(adLibraryData.categoriesData[img.category].label, img.category));
                                                                    setSelectedImages([`/uploads/${img.category}/${img.name}`]);
                                                                    setRecreateImages([`/uploads/${img.category}/${img.name}`]);
                                                                    setIsVideoMode(false);
                                                                    setActiveSidebarTab("images");
                                                                    router.push(getNavigationPath("images"), { scroll: false });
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
                                                                        setInput(getAdLibraryPrompt(catInfo.label, key));
                                                                        setSelectedImages([`/uploads/${key}/${imgName}`]);
                                                                        setRecreateImages([`/uploads/${key}/${imgName}`]);
                                                                        setIsVideoMode(false);
                                                                        setActiveSidebarTab("images");
                                                                        router.push(getNavigationPath("images"), { scroll: false });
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
                            ) : activeSidebarTab === "video-templates" ? (
                                <div className="w-full h-full overflow-y-auto scroll-hidden">
                                    <div className="max-w-5xl mx-auto p-6 md:p-8 md:pt-4 space-y-8">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                            <div className="space-y-1">
                                                <h2 className="text-2xl font-playfair font-medium text-black">Motion Styles</h2>
                                                <p className="text-sm text-black/50 font-archivo">
                                                    High-fidelity motion templates designed for your brand identity. Click to customize and generate.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Grid */}
                                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-2 space-y-2">
                                            {isLoadingTemplates ? (
                                                <div className="col-span-full flex items-center justify-center py-20">
                                                    <Loader2 className="w-8 h-8 text-black/20 animate-spin" />
                                                </div>
                                            ) : videoTemplates.length === 0 ? (
                                                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-4">
                                                    <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center">
                                                        <Clapperboard className="w-8 h-8 text-black/20" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="text-black font-archivo font-medium">No styles found</p>
                                                        <p className="text-sm text-black/40">You haven't added any motion styles yet.</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                videoTemplates.map((template) => (
                                                    <div
                                                        key={template.id}
                                                        className="group rounded-lg overflow-hidden break-inside-avoid mb-2 transition-all duration-300"
                                                    >
                                                        <div
                                                            className="relative overflow-hidden rounded-lg"
                                                            style={{ aspectRatio: `${template.width} / ${template.height}` }}
                                                        >
                                                            <VideoPreview
                                                                code={template.component_code}
                                                                width={template.width}
                                                                height={template.height}
                                                                duration={template.duration}
                                                                liveProps={(template as any).default_props || {}}
                                                            />
                                                        </div>
                                                        <div className="pt-4 pl-1 bg-white flex items-center rounded-lg rounded-t-none justify-between gap-4">
                                                            <div className="space-y-1">
                                                                <h3 className="font-archivo font-semibold text-black text-sm leading-none">{template.title}</h3>
                                                                <p className="text-xs text-black/50">{template.subtitle || "Premium Motion style"}</p>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <button
                                                                    className="bg-[#C68E17] cursor-pointer hover:bg-[#b07d14] text-white px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap"
                                                                    onClick={() => {
                                                                        // Set active template
                                                                        setActiveTemplate(template);

                                                                        // Set initial props from template's Supabase data
                                                                        setVideoLiveProps((template as any).default_props || {});

                                                                        // Set video code to template code
                                                                        setVideoCode(template.component_code);

                                                                        // Open Editor
                                                                        setIsLiveEditorOpen(true);

                                                                        // Switch to videos tab
                                                                        setActiveSidebarTab("videos");
                                                                        router.push(getNavigationPath("videos"), { scroll: false }); setIsVideoMode(true);

                                                                        // Clear input to focus on editing
                                                                        setInput("");
                                                                    }}
                                                                >
                                                                    Use this
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>

                            ) : activeSidebarTab === "videos" || (isVideoMode && !['overview', 'uploads', 'brand', 'ad-library', 'ideas', 'curated', 'video-templates'].includes(activeSidebarTab)) ? (
                                <div className="w-full max-w-7xl mx-auto">
                                    {videos.length === 0 && !isThinking ? (
                                        <div className="flex flex-col items-center justify-center py-12 text-center space-y-0">
                                            <div className="w-40 h-40 flex items-center justify-center">
                                                <img src="/uploads/noresults.svg" alt="No results" className="w-full h-full object-contain" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-lg font-archivo font-medium text-black/40">Your video gallery is empty</h3>
                                                <p className="text-sm text-black/30 max-w-xs">Switch to Video Mode in the chat and describe a scene to start creating.</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="columns-1 sm:columns-2 gap-3 space-y-3">

                                            {/* Video History Grid */}
                                            {(() => {
                                                let lastMonthLabel = '';
                                                const currentMonthLabel = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                const items = [];
                                                let hasItemsAbove = false;

                                                if (isThinking && !editingVideo) {
                                                    items.push(
                                                        <React.Fragment key="thinking-state">
                                                            <div className={`w-full pb-3 ${hasItemsAbove ? 'pt-10' : ''}`} style={{ columnSpan: 'all' } as any}>
                                                                <div className="flex items-center">
                                                                    <h3 className="font-archivo text-sm font-semibold text-black/40">{currentMonthLabel}</h3>
                                                                </div>
                                                            </div>
                                                            {thinkingStage === "thinking" ? (
                                                                <GridLoadingArea dimension={activeGenerationDimension} />
                                                            ) : (
                                                                <div className={`w-full break-inside-avoid mb-6 ${activeGenerationDimension.includes("9:16") ? 'aspect-[9/16]' : activeGenerationDimension.includes("1:1") ? 'aspect-square' : activeGenerationDimension.includes("4:5") ? 'aspect-[4/5]' : activeGenerationDimension.includes("21:9") ? 'aspect-[21/9]' : 'aspect-video'}`}>
                                                                    <VideoPreview
                                                                        code={videoCode || ""}
                                                                        isGenerating={true}
                                                                        width={
                                                                            activeGenerationDimension.includes("(9:16)") ? 1080 :
                                                                                activeGenerationDimension.includes("(1:1)") ? 1080 :
                                                                                    activeGenerationDimension.includes("(4:5)") ? 1080 :
                                                                                        activeGenerationDimension.includes("(21:9)") ? 1920 : 1920
                                                                        }
                                                                        height={
                                                                            activeGenerationDimension.includes("(9:16)") ? 1920 :
                                                                                activeGenerationDimension.includes("(1:1)") ? 1080 :
                                                                                    activeGenerationDimension.includes("(4:5)") ? 1350 :
                                                                                        activeGenerationDimension.includes("(21:9)") ? 822 : 1080
                                                                        }
                                                                        duration={selectedDuration}
                                                                        assets={{
                                                                            logoUrl: brandData?.logo_url || brandData?.logo,
                                                                            userImages: selectedImages || []
                                                                        }}
                                                                        liveProps={videoLiveProps}
                                                                        onMetadataLoaded={handleVideoMetadataLoaded}
                                                                    />
                                                                </div>
                                                            )}
                                                        </React.Fragment>
                                                    );
                                                    lastMonthLabel = currentMonthLabel;
                                                    hasItemsAbove = true;
                                                }

                                                const videoItems = filteredVideos.map((vid) => {
                                                    const date = vid.created_at ? new Date(vid.created_at) : new Date();
                                                    const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                    const showHeader = monthLabel !== lastMonthLabel;
                                                    if (showHeader) lastMonthLabel = monthLabel;
                                                    const vidDim = vid.dimensions || 'Widescreen (16:9)';
                                                    const result = (
                                                        <React.Fragment key={vid.id}>
                                                            {showHeader && (
                                                                <div className={`w-full pb-3 ${hasItemsAbove ? 'pt-10' : ''}`} style={{ columnSpan: 'all' } as any}>
                                                                    <div className="flex items-center">
                                                                        <h3 className="font-archivo text-sm font-semibold text-black/40">{monthLabel}</h3>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className={`w-full group relative rounded-lg overflow-hidden break-inside-avoid mb-6 ${vidDim.includes("9:16") ? 'aspect-[9/16]' : vidDim.includes("1:1") ? 'aspect-square' : vidDim.includes("4:5") ? 'aspect-[4/5]' : vidDim.includes("21:9") ? 'aspect-[21/9]' : 'aspect-video'}`}>
                                                                <VideoPreview
                                                                    code={(isThinking && editingVideo?.id === vid.id) ? (videoCode || vid.code) : vid.code}
                                                                    isGenerating={isThinking && editingVideo?.id === vid.id}
                                                                    width={
                                                                        vidDim.includes("(9:16)") ? 1080 :
                                                                            vidDim.includes("(1:1)") ? 1080 :
                                                                                vidDim.includes("(4:5)") ? 1080 :
                                                                                    vidDim.includes("(21:9)") ? 1920 : 1920
                                                                    }
                                                                    height={
                                                                        vidDim.includes("(9:16)") ? 1920 :
                                                                            vidDim.includes("(1:1)") ? 1080 :
                                                                                vidDim.includes("(4:5)") ? 1350 :
                                                                                    vidDim.includes("(21:9)") ? 822 : 1080
                                                                    }
                                                                    duration={(isThinking && editingVideo?.id === vid.id) ? selectedDuration : (vid.duration || 300)}
                                                                    assets={{
                                                                        logoUrl: brandData?.logo_url || brandData?.logo,
                                                                        userImages: vid.assets || []
                                                                    }}
                                                                    liveProps={editingVideo?.id === vid.id ? videoLiveProps : {}}
                                                                    onMetadataLoaded={editingVideo?.id === vid.id ? handleVideoMetadataLoaded : undefined}
                                                                    onError={(msg, videoId) => handleVideoError(videoId || vid.id, msg)}
                                                                />
                                                                <div className="absolute top-2 left-2 max-w-[calc(100%-160px)] w-fit bg-white/80 backdrop-blur-md px-2 py-1 rounded-md text-[10px] text-black opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-black/5 truncate">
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
                                                                            className="p-1.5 bg-black/60 hover:bg-black/70 rounded-md text-white transition-colors"
                                                                        >
                                                                            {copiedPromptId === vid.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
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
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50 capitalize">
                                                                            {isRenderingVideoId === vid.id ? (renderingStep || 'Rendering...') : 'download MP4'}
                                                                        </div>
                                                                    </div>

                                                                    {!!team_id && (
                                                                        <div className="relative group/tooltip">
                                                                            <button
                                                                                onClick={() => {
                                                                                    setCommentingAsset({ id: vid.id, type: 'video' });
                                                                                    setIsCommentModalOpen(true);
                                                                                }}
                                                                                className="bg-purple-500 hover:bg-purple-600 text-white p-1.5 rounded-md transition-colors"
                                                                            >
                                                                                <MessagesSquare className="w-3.5 h-3.5" />
                                                                            </button>
                                                                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50 capitalize">
                                                                                Comment
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => {
                                                                                setEditingVideo(vid);
                                                                                setVideoMetadata(null);
                                                                                setVideoLiveProps({});
                                                                                setSelectedDuration(vid.duration || 300);
                                                                                setInput(vid.prompt);
                                                                            }}
                                                                            disabled={isRenderingVideoId === vid.id}
                                                                            className={`${isRenderingVideoId === vid.id ? 'bg-[#C68E17]/50 cursor-not-allowed' : 'bg-[#C68E17] hover:bg-[#b07d14]'} text-white p-1.5 rounded-md transition-all`}
                                                                        >
                                                                            <Sparkles className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50 capitalize">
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
                                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50 capitalize tracking-wider">
                                                                            delete
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </React.Fragment>
                                                    );
                                                    hasItemsAbove = true;
                                                    return result;
                                                });
                                                return [...items, ...videoItems];
                                            })()}
                                        </div>
                                    )}
                                    {(videos.length > 0 || isThinking) && (
                                        <div className="h-[220px] w-full" aria-hidden="true" />
                                    )}
                                </div>
                            ) : (
                                <div className="w-full max-w-7xl mx-auto">
                                    {((activeSidebarTab === "videos" ? videos.length : images.length) > 0 || isGenerating) ? (
                                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
                                            {(() => {
                                                let lastMonthLabel = '';
                                                const currentMonthLabel = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                const items = [];
                                                let hasItemsAbove = false;
                                                if (isGenerating) {
                                                    items.push(
                                                        <React.Fragment key="generating-state">
                                                            <div className={`w-full pb-3 ${hasItemsAbove ? 'pt-10' : ''}`} style={{ columnSpan: 'all' } as any}>
                                                                <div className="flex items-center">
                                                                    <h3 className="font-archivo text-sm font-semibold text-black/40">{currentMonthLabel}</h3>
                                                                </div>
                                                            </div>
                                                            <GridLoadingArea dimension={activeGenerationDimension} />
                                                        </React.Fragment>
                                                    );
                                                    lastMonthLabel = currentMonthLabel;
                                                    hasItemsAbove = true;
                                                }

                                                const imageItems = filteredImages.map((img) => {
                                                    const date = img.created_at ? new Date(img.created_at) : new Date();
                                                    const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                                                    const showHeader = monthLabel !== lastMonthLabel;
                                                    if (showHeader) lastMonthLabel = monthLabel;

                                                    const result = (
                                                        <React.Fragment key={img.id}>
                                                            {showHeader && (
                                                                <div className={`w-full pb-3 ${hasItemsAbove ? 'pt-10' : ''}`} style={{ columnSpan: 'all' } as any}>
                                                                    <div className="flex items-center">
                                                                        <h3 className="font-archivo text-sm font-semibold text-black/40">{monthLabel}</h3>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className={`break-inside-avoid group relative rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 mb-3 ${activeResizeId === img.id ? 'overflow-visible z-[60]' : 'overflow-hidden'}`}>
                                                                {img.url ? (
                                                                    <img
                                                                        src={img.url}
                                                                        alt={img.prompt}
                                                                        onLoad={() => handleImageLoad(img.id)}
                                                                        className="w-full h-auto object-cover transition-transform duration-500"
                                                                    />
                                                                ) : (
                                                                    <div
                                                                        className="w-full bg-black/5 flex items-center justify-center overflow-hidden"
                                                                        style={{ aspectRatio: getAspectRatioFromDimensions(img.dimensions) }}
                                                                    >
                                                                        {/* Placeholder for loading state */}
                                                                    </div>
                                                                )}

                                                                {(regeneratingImages.includes(img.id) || resizingImages.includes(img.id) || refiningImages.includes(img.id) || img.isResizing || img.isRegenerating || img.isRefining || !img.url) && (
                                                                    <GridLoadingArea dimension={img.dimensions || selectedDimension} isOverlay={true} />
                                                                )}

                                                                {/* Top Prompt Info */}
                                                                <div className="absolute top-2 left-2 max-w-[calc(100%-160px)] w-fit bg-white/80 backdrop-blur-md px-2.5 py-1.5 rounded-md text-[10px] text-black opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-black/5 truncate">
                                                                    {img.prompt}
                                                                </div>

                                                                {/* Top Right Quality Show */}
                                                                <div className="absolute top-2 right-2 px-2 py-1.5 bg-white/80 backdrop-blur-md rounded-md border border-black/5 text-[9px] font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest pointer-events-none">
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
                                                                            disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-[#444] cursor-not-allowed' : 'bg-[#555] hover:bg-[#666]'}`}
                                                                        >
                                                                            {copiedPromptId === img.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                            {copiedPromptId === img.id ? 'Copied' : 'Copy Prompt'}
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => handleShareImage(img)}
                                                                            disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-orange-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
                                                                        >
                                                                            {copiedPromptId === (img.id + "-share") ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                            {copiedPromptId === (img.id + "-share") ? 'Link Copied' : 'Share Image'}
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative">
                                                                        <div className="relative group/tooltip">
                                                                            <button
                                                                                onClick={() => !(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) && setActiveResizeId(activeResizeId === img.id ? null : img.id)}
                                                                                className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
                                                                                disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            >
                                                                                {(sourceResizingImages.includes(img.id)) ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageUpscale className="w-3.5 h-3.5" />}
                                                                            </button>
                                                                            {!activeResizeId && (
                                                                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                                    Resize
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => setSelectedImageForExpand(img.url)}
                                                                            disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-600'}`}
                                                                        >
                                                                            <Expand className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                            Expand
                                                                        </div>
                                                                    </div>

                                                                    <div className="relative group/tooltip">
                                                                        <button
                                                                            onClick={() => handleRegenerateImage(img)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-600'}`}
                                                                            disabled={regeneratingImages.includes(img.id) || sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                        >
                                                                            <RefreshCw className={`w-3.5 h-3.5 ${(regeneratingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id)) ? 'animate-spin' : ''}`} />
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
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
                                                                            disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-[#966E15] cursor-not-allowed' : 'bg-[#C68E17] hover:bg-[#b07d14]'}`}
                                                                        >
                                                                            <SquarePen className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                            Edit
                                                                        </div>
                                                                    </div>

                                                                    {!!team_id && (
                                                                        <div className="relative group/tooltip">
                                                                            <button
                                                                                onClick={() => {
                                                                                    setCommentingAsset({ id: img.id, type: 'image', url: img.url });
                                                                                    setIsCommentModalOpen(true);
                                                                                }}
                                                                                className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-purple-400 cursor-not-allowed' : 'bg-purple-500 hover:bg-purple-600'}`}
                                                                                disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            >
                                                                                <MessagesSquare className="w-3.5 h-3.5" />
                                                                            </button>
                                                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                                Comment
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    <div className="relative" ref={activeDownloadDropdown === img.id ? downloadDropdownRef : null}>
                                                                        <div className="relative group/tooltip">
                                                                            <button
                                                                                onClick={() => {
                                                                                    if (currentPlanId === 'free') {
                                                                                        setIsPricingOpen(true);
                                                                                        return;
                                                                                    }
                                                                                    setActiveDownloadDropdown(activeDownloadDropdown === img.id ? null : img.id);
                                                                                }}
                                                                                disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                                className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-blue-400 cursor-not-allowed' : activeDownloadDropdown === img.id ? 'bg-blue-600' : 'bg-blue-500 hover:bg-blue-600'}`}
                                                                            >
                                                                                <Download className="w-3.5 h-3.5" />
                                                                            </button>
                                                                            {!activeDownloadDropdown && (
                                                                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                                    Download
                                                                                </div>
                                                                            )}
                                                                        </div>

                                                                        {activeDownloadDropdown === img.id && (
                                                                            <div className="absolute bottom-full right-0 mb-2 w-28 rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)] z-[60] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-bottom-right">
                                                                                <div className="py-1 px-1">
                                                                                    <button
                                                                                        onClick={() => handleDownloadImage(img.url, 'png', img.id)}
                                                                                        className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-black/60 hover:bg-black/5 hover:text-[#C68E17] transition-colors"
                                                                                    >
                                                                                        Download PNG
                                                                                    </button>
                                                                                    <button
                                                                                        onClick={() => handleDownloadImage(img.url, 'jpg', img.id)}
                                                                                        className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-black/60 hover:bg-black/5 hover:text-[#C68E17] transition-colors"
                                                                                    >
                                                                                        Download JPG
                                                                                    </button>
                                                                                    <button
                                                                                        onClick={() => handleDownloadImage(img.url, 'svg', img.id)}
                                                                                        disabled={isVectorizing.includes(img.id)}
                                                                                        className="w-full rounded-md flex items-center px-3 py-2 text-[11px] font-archivo text-black/60 hover:bg-black/5 hover:text-[#C68E17] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                                                                            disabled={sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)}
                                                                            className={`p-1.5 rounded-md text-white transition-colors ${(sourceResizingImages.includes(img.id) || sourceRegeneratingImages.includes(img.id) || sourceRefiningImages.includes(img.id)) ? 'bg-red-400 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
                                                                        >
                                                                            <Trash2 className="w-3.5 h-3.5" />
                                                                        </button>
                                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white/95 backdrop-blur-md text-black text-[10px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5 shadow-xl z-50">
                                                                            Delete
                                                                        </div>
                                                                    </div>


                                                                </div>


                                                            </div>
                                                        </React.Fragment>
                                                    );
                                                    hasItemsAbove = true;
                                                    return result;
                                                });
                                                return [...items, ...imageItems];

                                            })()}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-12 text-center space-y-0">
                                            <div className="w-40 h-40 flex items-center justify-center">
                                                <img src="/uploads/noresults.svg" alt="No results" className="w-full h-full object-contain" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-lg font-archivo font-medium text-black/40">Your image gallery is empty</h3>
                                                <p className="text-sm text-black/30 max-w-xs">Submit a prompt to generate high-quality on-brand assets.</p>
                                            </div>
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
                {!isNewWorkspace && !isExtracting && !['overview', 'uploads', 'brand', 'ad-library', 'animation', 'video-templates'].includes(activeSidebarTab) && (
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-0 z-50">
                        <div className="bg-[#f4f4f5]/80 backdrop-blur-3xl border border-black/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-3">
                            {/* VideoPropertyEditor removed to favor TemplateEditorPanel from the right */}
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
                                                setVideoMetadata(null);
                                                setVideoLiveProps({});
                                                setInput("");
                                            }}
                                            className="text-[10px] text-black/40 hover:text-black transition-colors flex items-center gap-1"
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
                                            className="text-[10px] text-black/40 hover:text-black transition-colors flex items-center gap-1"
                                        >
                                            <X className="w-3 h-3" />
                                            <span>Cancel</span>
                                        </button>
                                    </div>
                                )}
                                {activeTemplate && (
                                    <div className="flex items-center justify-between px-1 pb-1">
                                        <div className="flex items-center gap-1">
                                            <span className="text-[11px] font-archivo font-medium text-[#C68E17]">Editing Style</span>
                                            <div className="bg-[#C68E17] text-white px-2 py-0.5 rounded-sm flex items-center text-[11px] font-medium">
                                                <span>@{activeTemplate.title}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="relative group">
                                    <textarea
                                        ref={textareaRef}
                                        value={input}
                                        onChange={(e) => handleInputChange(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        onScroll={syncScroll}
                                        placeholder={isVideoMode ? (editingVideo ? "Describe changes to this video..." : "Describe your video scene...") : "Posters, merch, designs, anything..."}
                                        rows={3}
                                        className={`w-full font-archivo bg-white backdrop-blur-sm border border-black/10 rounded-lg px-4 py-3 text-sm text-black placeholder:text-black/30 focus:outline-none focus:border-[#C68E17]/20 transition-all resize-none overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${(activeSidebarTab === "videos" || isVideoMode) ? 'pr-10' : ''
                                            }`}
                                        style={{
                                            lineHeight: "1.25rem",
                                        }}
                                    />
                                    {suggestion && (
                                        <div
                                            ref={overlayRef}
                                            className={`absolute inset-0 pointer-events-none px-4 py-3 text-sm text-transparent font-archivo whitespace-pre-wrap break-words border border-transparent overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
                                                (activeSidebarTab === "videos" || isVideoMode) ? 'pr-10' : ''
                                            }`}
                                            style={{
                                                lineHeight: "1.25rem",
                                            }}
                                        >
                                            <span>{input}</span>
                                            <span className="text-black/40 font-archivo select-none">
                                                {suggestion}
                                            </span>
                                            <span className="inline-flex items-center ml-2 select-none align-middle pointer-events-none">
                                                <kbd className="border border-black/10 bg-black/5 px-1.5 py-1 rounded text-[10px] text-black/50 font-archivo font-medium leading-none">
                                                    Tab to apply
                                                </kbd>
                                            </span>
                                        </div>
                                    )}
                                    {(activeSidebarTab === "videos" || isVideoMode) && (
                                        <button
                                            type="button"
                                            onClick={() => setIsPromptGuideOpen(true)}
                                            className="absolute top-3 right-3 p-1 text-black/20 hover:text-[#C68E17] transition-colors"
                                            title="Best Practices"
                                        >
                                            <HelpCircle className="w-4 h-4" />
                                        </button>
                                    )}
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
                                                                <div className="w-fit min-w-[100px] max-w-fit bg-white border border-black/10 rounded-md overflow-hidden shadow-2xl">
                                                                    <img
                                                                        src={img}
                                                                        alt="Preview"
                                                                        className="w-auto h-auto object-contain max-h-48"
                                                                    />
                                                                    <div className="bg-white/95 px-2 py-1 border-t border-black/5 flex items-center justify-center gap-1.5">
                                                                        {recreateImages.includes(img) ? (
                                                                            <span className="text-[9px] text-[#C68E17] font-semibold uppercase tracking-wider">Recreate</span>
                                                                        ) : img.startsWith('data:') ? (
                                                                            <span className="text-[9px] text-black/40 font-semibold uppercase tracking-wider">Asset Preview</span>
                                                                        ) : (
                                                                            <span className="text-[9px] text-[#4facfe] font-bold uppercase tracking-wider">Edit</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                {/* Triangle Arrow */}
                                                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-black/10 rotate-45"></div>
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
                                                            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-black/5 border border-dashed border-black/20 transition-colors text-black/60 hover:text-black"
                                                            aria-label="Add Assets"
                                                        >
                                                            <Plus className="w-4 h-4" strokeWidth={2} />
                                                        </button>
                                                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-white border border-black/10 text-black text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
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
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "ideas" ? 'bg-black/5 text-[#C68E17]' : 'hover:bg-black/5 text-black/60 hover:text-black'}`}
                                                aria-label="Ideas"
                                            >
                                                <Lightbulb className="w-4 h-4" strokeWidth={2} fill={activeSidebarTab === "ideas" ? "currentColor" : "none"} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-white border border-black/10 text-black text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
                                                Ideas
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-curated">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab("curated")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "curated" ? 'bg-black/5 text-[#C68E17]' : 'hover:bg-black/5 text-black/60 hover:text-black'}`}
                                                aria-label="Star"
                                            >
                                                <Star className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-white border border-black/10 text-black text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
                                                Curated Aesthetics
                                            </div>
                                        </div>
                                        <div className="relative group" id="walkthrough-ad-library">
                                            <button
                                                type="button"
                                                onClick={() => setActiveSidebarTab("ad-library")}
                                                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${activeSidebarTab === "ad-library" ? 'bg-black/5 text-[#C68E17]' : 'hover:bg-black/5 text-black/60 hover:text-black'}`}
                                                aria-label="Ad Library"
                                            >
                                                <LayoutTemplate className="w-4 h-4" strokeWidth={2} />
                                            </button>
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-[5px] bg-white border border-black/10 text-black text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
                                                Ad Library
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {isVideoMode && (
                                            <div className="relative" ref={durationRef}>
                                                <button
                                                    type="button"
                                                    onClick={() => setDurationOpen((prev) => !prev)}
                                                    className="font-archivo text-xs text-black/80 px-3 py-2 hover:bg-black/5 rounded-lg transition-colors flex items-center gap-1.5"
                                                    aria-haspopup="listbox"
                                                    aria-expanded={durationOpen}
                                                >
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span>{selectedDuration >= 1800 ? `${selectedDuration / 1800}m` : `${selectedDuration / 30}s`}</span>
                                                    <ChevronDown className={`w-3 h-3 transition-transform ${durationOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {durationOpen && (
                                                    <div className="absolute bottom-full left-0 mb-2 w-48 rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)] z-50">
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
                                                                    className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-black/5 transition-colors ${selectedDuration === item.value ? "text-[#C68E17]" : "text-black/40"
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
                                        {activeSidebarTab === "videos" && (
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

                                                    if (!nextMode && activeSidebarTab === "videos") {
                                                        setActiveSidebarTab("images");
                                                    }

                                                    if (nextMode) {
                                                        const videoOptions = ["Widescreen (16:9)", "Mobile (9:16)", "Square (1:1)"];
                                                        if (!videoOptions.includes(selectedDimension)) {
                                                            setSelectedDimension("Widescreen (16:9)");
                                                        }
                                                    }
                                                }}
                                                className={`font-archivo text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 relative ${isVideoMode ? "text-[#C68E17] bg-black/5" : "text-black/80 hover:bg-black/5"}`}
                                            >
                                                <Video className="w-3.5 h-3.5" />
                                                <span>Video Mode</span>
                                            </button>
                                        )}
                                        {/* Animation Mode Toggle */}
                                        {activeSidebarTab === "animation" && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (currentPlanId === 'free') {
                                                        setIsPricingOpen(true);
                                                        return;
                                                    }
                                                    setIsAnimationMode(!isAnimationMode);
                                                }}
                                                className={`font-archivo text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 relative ${isAnimationMode ? "text-[#C68E17] bg-black/5" : "text-black/80 hover:bg-black/5"}`}
                                            >
                                                <Zap className="w-3.5 h-3.5" />
                                                <span>Animation Mode</span>
                                            </button>
                                        )}

                                        {/* Resolution Selector */}
                                        {!isVideoMode && !isAnimationMode && (
                                            <div className="relative" ref={resolutionRef} id="walkthrough-quality">
                                                <button
                                                    type="button"
                                                    onClick={() => setResolutionOpen((prev) => !prev)}
                                                    className="font-archivo text-xs text-black/80 px-3 py-2 hover:bg-black/5 rounded-lg transition-colors flex items-center gap-1.5"
                                                    aria-haspopup="listbox"
                                                    aria-expanded={resolutionOpen}
                                                >
                                                    <Monitor className="w-3.5 h-3.5" />
                                                    <span>{selectedResolution}</span>
                                                    <ChevronDown className={`w-3 h-3 transition-transform ${resolutionOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {resolutionOpen && (
                                                    <div className="absolute bottom-full left-0 mb-2 w-48 rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)] overflow-hidden">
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
                                                                    className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-black/5 transition-colors ${selectedResolution === item.label ? "text-[#C68E17]" : "text-black/40"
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
                                        {!isAnimationMode && (
                                            <div className="relative" ref={dimensionRef} id="walkthrough-dimensions">
                                                <button
                                                    type="button"
                                                    onClick={() => setDimensionOpen((prev) => !prev)}
                                                    className="font-archivo text-xs text-black/80 px-3 py-2 hover:bg-black/5 rounded-lg transition-colors flex items-center gap-1.5"
                                                    aria-haspopup="listbox"
                                                    aria-expanded={dimensionOpen}
                                                >
                                                    <Move className="w-3.5 h-3.5" />
                                                    <span>{selectedDimension}</span>
                                                    <ChevronDown className={`w-3 h-3 transition-transform ${dimensionOpen ? "rotate-180" : ""}`} />
                                                </button>
                                                {dimensionOpen && (
                                                    <div className="absolute bottom-full right-0 mb-2 w-56 rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)]">
                                                        <div className="max-h-72 overflow-y-auto scroll-hidden py-1 px-1">
                                                            {isVideoMode ? (
                                                                [
                                                                    { label: "Widescreen (16:9)", credits: "1 credit" },
                                                                    { label: "Mobile (9:16)", credits: "1 credit" },
                                                                    { label: "Square (1:1)", credits: "1 credit" },
                                                                    { label: "Social (4:5)", credits: "1 credit" },
                                                                    { label: "Cinematic (21:9)", credits: "1 credit" },
                                                                ].map((item) => (
                                                                    <button
                                                                        key={item.label}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setSelectedDimension(item.label);
                                                                            setDimensionOpen(false);
                                                                        }}
                                                                        className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-black/5 transition-colors ${selectedDimension === item.label ? "text-[#C68E17]" : "text-black/40"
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
                                                                    { label: "Social (4:5)", credits: "1 credit" },
                                                                    { label: "Mobile (9:16)", credits: "1 credit" },
                                                                    { label: "Landscape (3:2)", credits: "1 credit" },
                                                                    { label: "Landscape (4:3)", credits: "1 credit" },
                                                                    { label: "Classic (5:4)", credits: "2 credits" },
                                                                    { label: "Widescreen (16:9)", credits: "1 credits" },
                                                                    { label: "Cinematic (21:9)", credits: "1 credit" },
                                                                    { label: "Auto (AI decides)", credits: "1-2 credits" },
                                                                ].map((item) => (
                                                                    <button
                                                                        key={item.label}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setSelectedDimension(item.label);
                                                                            setDimensionOpen(false);
                                                                        }}
                                                                        className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-xs font-archivo hover:bg-black/5 transition-colors ${selectedDimension === item.label ? "text-[#C68E17]" : "text-black/40"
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
                                        )}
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
                    className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-300 ${isLogoModalOpen
                        ? "pointer-events-auto opacity-100 backdrop-blur-md"
                        : "pointer-events-none opacity-0"
                        } bg-white/20`}
                    onClick={() => setIsLogoModalOpen(false)}
                >
                    <div
                        className={`w-full max-w-sm transform rounded-2xl bg-white border border-black/5 p-12 shadow-[0_24px_60px_rgba(0,0,0,0.1)] transition-all duration-300 ${isLogoModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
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
                    onDelete={handleDeleteAccount}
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

                {/* Prompt Best Practices Modal */}
                <div
                    className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-300 ${isPromptGuideOpen
                        ? "pointer-events-auto opacity-100 backdrop-blur-md"
                        : "pointer-events-none opacity-0"
                        } bg-black/60`}
                    onClick={() => setIsPromptGuideOpen(false)}
                >
                    <div
                        className={`w-full max-w-2xl transform rounded-2xl bg-white border border-black/5 p-6 shadow-xl transition-all duration-300 ${isPromptGuideOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="space-y-6">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-playfair font-medium text-black">Video Generation Best Practices</h3>
                                <p className="text-sm text-black/50 font-archivo">How to get the most out of Ore&apos;s motion design engine.</p>
                            </div>

                            <div className="space-y-4 text-sm text-black/80 leading-relaxed font-archivo">
                                <p>
                                    When generating videos with Ore, think of your prompt as a creative brief rather than a simple command. The most effective videos come from prompts that define a clear structure. Instead of just asking for a video, try breaking it down into timecodes or beats. For example, describing what should happen in the first 5 seconds versus the final payoff helps the AI understand the rhythm and pacing of the motion.
                                </p>

                                <p>
                                    Be specific about the visual physics and brand alignment. Ore already knows your brand&apos;s color palette, typography, and logo behavior. Words like &quot;kinetic,&quot; &quot;minimal,&quot; or &quot;editorial&quot; go a long way in defining the aesthetic. Ore is built for high-end, premium motion, so focusing on smooth transitions and deliberate easing will always yield better results than overcomplicating the scene.
                                </p>

                                <p>
                                    For product launches or explainer videos, always end with a strong &quot;lockup.&quot; This means holding your logo, tagline, and call-to-action on the screen long enough for the viewer to read it twice. This ensures your brand identity sticks even after the dynamic animations conclude. Remember, social-first videos perform best when the &quot;hook&quot; happens in the first 3 seconds—keep your opening intense and your resolution clear.
                                </p>
                            </div>

                            <div className="pt-6 border-t border-black/5">
                                <div className="flex flex-col gap-2">
                                    <span className="text-xs font-semibold text-[#C68E17] uppercase tracking-normal">Future Tasks</span>
                                    <p className="text-xs text-black/70 font-archivo">
                                        We are working on integrating full-scale AI video generation and professional AI voiceovers to move from static motion graphics to true, high-fidelity motion design and storytelling.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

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

                <OutOfCreditsModal
                    id={outOfCreditsModalId}
                    open={isOutOfCreditsOpen}
                    onClose={() => setIsOutOfCreditsOpen(false)}
                    onUpgrade={() => {
                        setIsOutOfCreditsOpen(false);
                        setIsPricingOpen(true);
                    }}
                    currentBalance={credits}
                    requiredCredits={requiredCreditsForAction}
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



                {/* Image Expansion Modal */}
                <div
                    className={`fixed inset-0 z-[200] flex items-center justify-center p-6 transition-all duration-300 ${selectedImageForExpand
                        ? "pointer-events-auto opacity-100 backdrop-blur-xl animate-in fade-in"
                        : "pointer-events-none opacity-0"
                        } bg-white/70 backdrop-blur-3xl`}
                    onClick={() => setSelectedImageForExpand(null)}
                >
                    <div
                        className={`relative max-w-full max-h-full transform transition-all duration-300 flex items-center justify-center ${selectedImageForExpand ? "scale-100 translate-y-0 animate-in fade-in zoom-in-95 duration-200" : "scale-95 translate-y-4"
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {selectedImageForExpand && (
                            <div className="relative p-[6px] bg-white rounded-xl border border-black/10 shadow-[0_32px_80px_rgba(0,0,0,0.15)] overflow-hidden">
                                <img
                                    src={selectedImageForExpand}
                                    alt="Expanded asset"
                                    className="w-auto h-auto max-h-[85vh] max-w-[90vw] object-contain rounded-[6px] shadow-2xl"
                                />
                                <button
                                    onClick={() => setSelectedImageForExpand(null)}
                                    className="absolute top-4 right-4 p-1.5 bg-black/5 hover:bg-black/10 rounded-full text-white backdrop-blur-md transition-all border border-black/5 group"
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

                {/* Global Resize Modal */}
                {(() => {
                    const currentImage = images.find(img => img.id === activeResizeId);
                    return (
                        <ResizeModal
                            isOpen={!!activeResizeId}
                            onClose={() => setActiveResizeId(null)}
                            onResize={(ratio) => {
                                if (currentImage) handleGenerativeResize(currentImage, ratio);
                                setActiveResizeId(null);
                            }}
                            imageUrl={currentImage?.url || null}
                            currentRatio={getAspectRatioFromDimensions(currentImage?.dimensions || selectedDimension)}
                        />
                    );
                })()}

                {
                    showWalkthrough && (
                        <Walkthrough
                            onClose={() => {
                                setShowWalkthrough(false);
                                localStorage.setItem("ore_walkthrough_seen", "true");
                                // Optionally clear the query param without refreshing
                                router.replace(getNavigationPath(activeSidebarTab));
                            }}
                        />
                    )
                }

                <AnimatePresence>
                    {videoErrorNotification && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, x: 20 }}
                            animate={{ opacity: 1, y: 0, x: 0 }}
                            exit={{ opacity: 0, y: -20, x: 20 }}
                            className="fixed top-6 right-6 z-[9999] max-w-sm w-full"
                        >
                            <div className={`${videoErrorNotification.type === 'error' ? 'bg-red-500' : 'bg-[#C68E17]'} border p-3 rounded-md flex items-start gap-3`}>
                                {videoErrorNotification.type === 'error' ? (
                                    <div className="p-2 rounded-md text-white">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                ) : (
                                    <div className="p-2 rounded-md text-white">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                )}
                                <div className="flex-1">
                                    <h3 className={`text-sm font-medium ${videoErrorNotification.type === 'error' ? 'text-white' : 'text-white'}`}>
                                        {videoErrorNotification.type === 'error' ? 'Video Generation Failed' : 'Credits Restored'}
                                    </h3>
                                    <p className={`text-xs mt-0.5 font-archivo ${videoErrorNotification.type === 'error' ? 'text-white/80' : 'text-white/80'}`}>
                                        {videoErrorNotification.message}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setVideoErrorNotification(null)}
                                    className="p-1 hover:bg-black/5 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4 text-black/40" />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {isSwitching && !isTeamEmpty && (
                    <div className="fixed inset-0 z-[999] bg-white flex flex-col items-center justify-center animate-in fade-in duration-500">
                        <div className="animate-pulse">
                            <Image
                                src="/icon2.webp"
                                alt="Ore loader"
                                width={50}
                                height={50}
                            />
                        </div>
                    </div>
                )}

                <TemplateEditorPanel
                    isOpen={isLiveEditorOpen}
                    onClose={() => {
                        setIsLiveEditorOpen(false);
                        setActiveTemplate(null);
                        setVideoLiveProps({});
                        setVideoCode(null);
                    }}
                    template={activeTemplate}
                    liveProps={videoLiveProps}
                    setLiveProps={setVideoLiveProps}
                    onSave={handleSaveTemplate}
                    isSaving={isSavingVideoProps}
                    videoCode={videoCode || activeTemplate?.component_code}
                    brandData={brandData}
                    selectedImages={selectedImages}
                    handleVideoMetadataLoaded={handleVideoMetadataLoaded}
                />
                {isCommentModalOpen && commentingAsset && (
                    <CommentModal
                        isOpen={isCommentModalOpen}
                        onClose={() => {
                            setIsCommentModalOpen(false);
                            setCommentingAsset(null);
                        }}
                        assetId={commentingAsset.id}
                        assetType={commentingAsset.type}
                        assetUrl={commentingAsset.url}
                        userId={userId}
                        userName={userName}
                        userEmail={userEmail}
                    />
                )}

                {/* Notification Toast */}
                <AnimatePresence>
                    {notification && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, x: 20 }}
                            animate={{ opacity: 1, y: 0, x: 0 }}
                            exit={{ opacity: 0, y: -20, x: 20 }}
                            className="fixed top-6 right-6 z-[9999] bg-black text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 border border-white/10"
                        >
                            {notification.type === 'success' ? <CheckCircle className="w-5 h-5 text-green-400" /> : <AlertCircle className="w-5 h-5 text-red-400" />}
                            <span className="font-archivo text-sm font-medium">{notification.message}</span>
                        </motion.div>
                    )}
                </AnimatePresence>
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


function IdeaTag({ name, icon, description, onClick, activeIdea, isThinking }: {
    name: string;
    icon: React.ReactElement;
    description: string;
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
            className={`w-full p-3 rounded-lg border transition-all flex flex-col items-start text-left ${isActive
                ? 'bg-[#C68E17]/5 text-[#C68E17] border-[#C68E17]/20'
                : 'bg-white text-black border-black/5 hover:border-black/10'
                } ${isThinking && !isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            <div className="w-8 h-8 rounded-lg bg-black/[0.03] flex items-center justify-center flex-shrink-0 mb-3">
                {isActive ? <Loader2 className="w-4 h-4 animate-spin" /> : React.cloneElement(icon as React.ReactElement<any>, { className: "w-4 h-4" })}
            </div>
            <div className="space-y-1.5">
                <h3 className="font-semibold text-sm leading-tight">{name}</h3>
                <p className="text-xs text-black/50 leading-relaxed font-archivo">{description}</p>
            </div>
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

function SidebarTab({ id, icon, label, isExpanded, activeTab, onClick, showStarterTag }: {
    id: string;
    icon: React.ReactNode;
    label: string;
    isExpanded: boolean;
    activeTab: string;
    onClick: () => void;
    showStarterTag?: boolean;
}) {
    const isActive = activeTab === id;
    return (
        <div className="relative group/tooltip">
            <button
                onClick={onClick}
                className={`flex items-center group rounded-md justify-center transition-all duration-200 ${isExpanded
                        ? "w-full px-4 py-2 gap-1 justify-start"
                        : "w-9 h-9 px-0 justify-center mx-auto gap-0"
                    } ${isActive
                        ? "bg-[#C68E17]/10 text-black"
                        : "text-black/50 hover:bg-black/5 hover:text-black"
                    }`}
            >
                <div className={`${isActive ? "text-black" : "text-black/50 group-hover:text-black"} flex-shrink-0 flex items-center justify-center w-5 h-5`}>
                    {icon}
                </div>
                <div className={`overflow-hidden transition-all duration-200 flex items-center gap-2 ${isExpanded ? "opacity-100 flex-1 ml-1" : "opacity-0 w-0 ml-0"}`}>
                    <span className="text-[14px] font-medium font-archivo whitespace-nowrap">{label}</span>
                    {showStarterTag && isExpanded && (
                        <span className="px-1.5 py-0.5 rounded-sm bg-[#c68e17] text-[#fff] text-[8px] font-medium uppercase tracking-tight flex-shrink-0 ml-auto mr-1">
                            Starter
                        </span>
                    )}
                </div>
            </button>
            {!isExpanded && (
                <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1 bg-white border border-black/5 text-black text-[12px] rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-[999] translate-x-[-10px] group-hover/tooltip:translate-x-0 font-archivo shadow-xs">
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

const VideoPropertyEditor = ({ metadata, values, onChange, onSave, isSaving }: { metadata: any; values: any; onChange: (key: string, val: any) => void; onSave: () => void; isSaving?: boolean }) => {
    if (!metadata || !metadata.schema) return null;
    return (
        <div className="space-y-4 p-4 bg-white border border-black/10 rounded-xl mb-4">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <h4 className="text-xs font-medium text-black/60">Live Editor</h4>
                </div>
                <button
                    onClick={onSave}
                    disabled={isSaving}
                    className="px-3 py-2 bg-[#C68E17] text-white text-xs font-medium rounded-md hover:bg-[#b07d14] transition-all disabled:opacity-50 flex items-center"
                >
                    {isSaving ? (
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <span>Save Changes</span>
                    )}
                </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {Object.entries(metadata.schema).map(([key, type]) => {
                    if (key === 'durationInFrames') return null;
                    const currentValue = values[key] !== undefined ? values[key] : (metadata.props?.[key]);
                    return (
                        <div key={key} className="space-y-1.5">
                            <label className="text-[10px] font-medium uppercase tracking-tight text-black/50 ml-0.5">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                            </label>
                            {(type === 'text' || type === 'string') ? (
                                <input
                                    type="text"
                                    value={currentValue !== undefined ? currentValue : ''}
                                    onChange={(e) => onChange(key, e.target.value)}
                                    className="w-full bg-black/[0.03] border border-black/5 px-3 py-2 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#C68E17]/20 transition-all font-archivo text-black"
                                    placeholder={`Enter ${key}...`}
                                />
                            ) : type === 'color' ? (
                                <div className="flex items-center gap-2 bg-black/[0.03] p-1.5 rounded-lg border border-black/5">
                                    <input
                                        type="color"
                                        value={currentValue || '#000000'}
                                        onChange={(e) => onChange(key, e.target.value)}
                                        className="h-6 w-9 rounded-sm border-none bg-transparent p-0 cursor-pointer overflow-hidden"
                                    />
                                    <span className="text-[10px] font-mono text-black/40 uppercase font-medium">
                                        {currentValue || '#000000'}
                                    </span>
                                </div>
                            ) : (type === 'number' || type === 'position') ? (
                                <div className="space-y-1">
                                    <input
                                        type="range"
                                        min="-1000"
                                        max="1000"
                                        value={currentValue || 0}
                                        onChange={(e) => onChange(key, Number(e.target.value))}
                                        className="w-full h-1 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[#C68E17]"
                                    />
                                    <div className="flex justify-between items-center text-[8px] font-mono text-black/30">
                                        <span>Pos: {currentValue || 0}</span>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
