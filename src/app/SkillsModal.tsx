"use client";

import { useState } from "react";
import {  
    Check,
    Pencil
} from "lucide-react";

export type Skill = {
    id: string;
    name: string;
    description: string;
    instructions: string;
};

export const PREDEFINED_SKILLS: Skill[] = [
    {
        id: "cinematic",
        name: "Cinematic Vision",
        description: "Enforces film rules: slow-burn pans, shallow depth-of-field, and sophisticated lighting.",
        instructions: "Always use cinematic camera movements like slow pans and dollies. Focus on high-end lighting with soft shadows. Ensure depth of field is used to emphasize key elements. Aesthetics should feel like high-budget film production."
    },
    {
        id: "direct_response",
        name: "Direct Response",
        description: "Prioritizes fast hooks and clear CTAs. High-energy editing for maximum conversion.",
        instructions: "Prioritize a strong visual hook in the first 2 seconds. Use fast cuts and dynamic text overlays. Ensure the Call to Action is highly visible. Optimized for performance marketing and social ads."
    },
    {
        id: "viral_energy",
        name: "Viral Energy",
        description: "TikTok/Reels style. High-energy rhythmic cuts and trendy motion graphics.",
        instructions: "Use fast-paced, rhythmic editing styles common on TikTok and Reels. Incorporate dynamic typography transitions. High energy and vibrant motion patterns should be prioritized."
    },
    {
        id: "minimalist",
        name: "Minimalist Pro",
        description: "Clean, sophisticated layouts with subtle motion and premium breathing room.",
        instructions: "Keep layouts extremely clean and uncluttered. Use subtle, slow micro-animations. Emphasize negative space and premium typography. Avoid fast cuts or overwhelming motion."
    },
    {
        id: "product_spotlight",
        name: "Product Spotlight",
        description: "High focus on product details, soft bokeh, and perfectly centered product shots.",
        instructions: "Center the product perfectly in every frame. Use macro-style closeups. Lighting should highlight textures and materials. Backgrounds should be clean and non-distracting."
    },
    {
        id: "documentary",
        name: "Documentary Raw",
        description: "Natural lighting, subtle handheld camera shakes, and authentic realism.",
        instructions: "Use natural, unpolished lighting. Incorporate subtle handheld camera movement for an organic feel. Avoid overly stylized transitions or effects. Focus on authentic storytelling."
    },
    {
        id: "future_tech",
        name: "Future Tech",
        description: "High-contrast neon lighting, glitch transitions, and sci-fi aesthetic.",
        instructions: "Use high-contrast lighting with neon accents. Incorporate glitch-style transitions and high-tech digital overlays. Motion should be sharp and calculated."
    },
    {
        id: "fashion",
        name: "Fashion Editorial",
        description: "Stylized high-contrast shots, bold movements, and avant-garde aesthetic.",
        instructions: "Prioritize bold, stylized camera movements. High-contrast black and white or vibrant color grades. Focus on silhouettes and fast, artistic cutting patterns."
    }
];

export const IMAGE_SKILLS: Skill[] = [
    {
        id: "liquid_chrome",
        name: "Liquid Chrome",
        description: "Surreal, high-shine metallic surfaces with distorted organic reflections.",
        instructions: "Surround the subject with highly reflective, fluid-like chrome textures. Use high-contrast studio lighting to create sharp specular highlights and deep, warped reflections. The aesthetic should feel futuristic and premium."
    },
    {
        id: "infrared_dreams",
        name: "Infrared Dreams",
        description: "Surreal false-color aesthetic with vibrant magentas and electric teals.",
        instructions: "Apply a false-color infrared look. Natural foliage should become vibrant magenta or pink, while water and skies become deep teals or electric blues. High contrast and ethereal atmospheric glow."
    },
    {
        id: "risograph_indie",
        name: "Risograph Indie",
        description: "Authentic indie zine style with grainy textures and ink-bleed artifacts.",
        instructions: "Simulate risograph printing with distinct grain textures, organic ink-bleed at edges, and slight color misregistration. Use a limited, vibrant color palette typical of indie print culture."
    },
    {
        id: "vaporwave_glow",
        name: "Vaporwave Glow",
        description: "80s retro-futurism with neon grids, pastels, and hazy gradients.",
        instructions: "Incorporate 80s synthwave elements: neon wireframe grids, low-poly geometry, and hazy sunset gradients of pink, cyan, and purple. The overall mood should be nostalgic and digital."
    },
    {
        id: "double_exposure",
        name: "Double Exposure",
        description: "Artistic blending of two subjects into one cinematic silhouette.",
        instructions: "Create a double exposure effect where a primary silhouette acts as a window into a secondary environment or texture. Use soft transparencies and high-contrast edges to separate the subjects artistically."
    },
    {
        id: "ukiyo_pop",
        name: "Ukiyo-e Pop",
        description: "Traditional Japanese woodblock style mixed with modern pop-art colors.",
        instructions: "Use the flat perspective and bold linework of traditional Japanese Ukiyo-e prints. Mix this with hyper-vibrant pop-art colors and modern subjects for a unique cultural fusion."
    },
    {
        id: "macro_abstract",
        name: "Macro Abstract",
        description: "Extreme focus on micro-textures—fiber, glass, metal—as organic patterns.",
        instructions: "Simulate a macro lens with extremely shallow depth of field. Focus on the raw texture of materials like woven fabric, liquid droplets, or brushed metal, turning them into organic abstract compositions."
    },
    {
        id: "claymation_3d",
        name: "Claymation 3D",
        description: "Whimsical, hand-crafted clay aesthetic with tactile surface imperfections.",
        instructions: "Model everything with a tactile, hand-molded clay texture. Include subtle fingerprints, uneven surfaces, and soft rounded shapes to simulate traditional stop-motion claymation."
    }
];

type SkillsModalProps = {
    open: boolean;
    onClose: () => void;
    selectedSkillId: string;
    customInstructions: string;
    onSelectSkill: (skillId: string, customText?: string) => void;
};

export default function SkillsModal({ 
    open, 
    onClose, 
    selectedSkillId, 
    customInstructions,
    onSelectSkill 
}: SkillsModalProps) {
    const [isEditingCustom, setIsEditingCustom] = useState(false);
    const [tempCustomText, setTempCustomText] = useState(customInstructions);
    const [error, setError] = useState<string | null>(null);

    const handleApply = () => {
        if (selectedSkillId === "custom" && !customInstructions.trim() && !tempCustomText.trim()) {
            setError("Please provide custom commands or select a predefined skill.");
            return;
        }
        setError(null);
        onClose();
    };

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-200 ${
                open ? "pointer-events-auto opacity-100 backdrop-blur-sm" : "pointer-events-none opacity-0"
            } bg-black/20`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop click-to-close */}
            <div
                className="absolute inset-0"
                onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
            />

            {/* Modal Content */}
            <div
                className={`relative w-full max-h-[90vh] max-w-2xl transform rounded-xl bg-white/98 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 overflow-y-auto scroll-hidden ${
                    open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h2 className="font-playfair text-xl font-semibold text-[#111]">
                            Video Skills
                        </h2>
                        <p className="font-archivo mt-1 text-sm text-[#555]">
                            Select a specialized creative director to guide your video generation.
                        </p>
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {PREDEFINED_SKILLS.map((skill) => {
                        const isSelected = selectedSkillId === skill.id;
                        return (
                            <div 
                                key={skill.id}
                                onClick={() => {
                                    onSelectSkill(skill.id);
                                    setIsEditingCustom(false);
                                    setError(null);
                                }}
                                className={`group relative rounded-lg border p-4 transition-all duration-200 cursor-pointer ${
                                    isSelected 
                                        ? "bg-gray-50 border-[#C68E17]/50" 
                                        : "bg-white border-[#e1e1e1] hover:border-[#C68E17]/30 hover:bg-[#fcfaf5]"
                                }`}
                            >
                                <div className="flex-1 min-w-0 pr-6">
                                    <h3 className="text-sm font-bold font-archivo mb-1 text-[#111]">
                                        {skill.name}
                                    </h3>
                                    <p className="text-[11px] leading-relaxed text-[#666]">
                                        {skill.description}
                                    </p>
                                </div>
                                {isSelected && (
                                    <div className="absolute top-4 right-4 transition-all duration-200">
                                        <Check className="w-4 h-4 text-[#C68E17]" />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Custom Instructions */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-6 mt-2">
                        <span className="text-[10px] font-semibold text-[#888] uppercase">Custom Commands</span>
                    </div>
                    
                    {isEditingCustom ? (
                        <div className="space-y-3">
                            <textarea
                                value={tempCustomText}
                                onChange={(e) => setTempCustomText(e.target.value)}
                                placeholder="Example: Use extremely dark backgrounds with neon pink accents..."
                                className="w-full h-24 font-archivo bg-[#f5f5f5] border border-[#e1e1e1] rounded-lg px-3 py-2 text-sm text-[#111] placeholder:text-[#999] focus:outline-none focus:border-[#C68E17] transition-all resize-none"
                            />
                            <div className="flex justify-end gap-3 font-archivo text-sm">
                                <button
                                    onClick={() => {
                                        setIsEditingCustom(false);
                                        setTempCustomText(customInstructions);
                                    }}
                                    className="px-4 py-2 text-[#666] hover:text-[#111] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        onSelectSkill("custom", tempCustomText);
                                        setIsEditingCustom(false);
                                    }}
                                    className="px-4 py-2 rounded-lg bg-[#C68E17] text-white font-archivo text-sm hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                                >
                                    Save Custom Skill
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div
                            onClick={() => {
                                setIsEditingCustom(true);
                                onSelectSkill("custom", tempCustomText);
                            }}
                            className={`group relative rounded-lg border p-4 transition-all duration-200 cursor-pointer flex items-center justify-between ${
                                selectedSkillId === "custom" 
                                    ? "bg-gray-50 border-[#C68E17]/50" 
                                    : "bg-white border-[#e1e1e1] hover:bg-[#fcfaf5]"
                            }`}
                        >
                            <div className="flex items-center gap-4">
                                <h3 className="text-sm font-bold font-archivo text-[#111]">
                                    Custom Expert Instructions
                                </h3>
                                <p className="text-[11px] text-[#666] truncate max-w-[150px]">
                                    {customInstructions || "Define your aesthetic..."}
                                </p>
                            </div>
                            <Pencil className="w-3.5 h-3.5 text-[#999] group-hover:text-[#C68E17] transition-colors" />
                        </div>
                    )}
                </div>

                {error && (
                    <div className="mt-2 duration-200">
                        <p className="text-xs text-red-500 font-archivo bg-red-50 border border-red-100 p-2 rounded-lg text-center">
                            {error}
                        </p>
                    </div>
                )}

                <div className="mt-8 flex justify-end gap-3 font-archivo text-sm">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleApply}
                        className="px-6 py-2 bg-[#C68E17] text-white font-archivo text-sm font-medium rounded-lg hover:bg-[#b07d14] transition-all shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                    >
                        Apply Skill
                    </button>
                </div>
            </div>
        </div>
    );
}
