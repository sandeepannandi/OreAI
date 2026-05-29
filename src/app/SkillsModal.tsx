"use client";

import { useState } from "react";
import {  
    Check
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
        id: "photographic",
        name: "Photographic",
        description: "Photorealistic style with natural lighting and sharp focus.",
        instructions: "Achieve a photorealistic result. Use natural lighting, sharp focus, and high-fidelity textures. Avoid stylized filters. The result should look like a professional photograph shot with a high-end DSLR."
    },
    {
        id: "cinematic",
        name: "Cinematic",
        description: "High-end film aesthetic with dramatic lighting.",
        instructions: "Apply a cinematic film look. Use anamorphic flares, shallow depth of field, and dramatic chiaroscuro lighting. Focus on cinematic color grading and atmospheric elements like mist or soft light rays."
    },
    {
        id: "3d_render",
        name: "3D Render",
        description: "Vibrant and polished 3D digital art style.",
        instructions: "Produce a high-end 3D digital render aesthetic. Use vibrant colors, polished materials with ray-traced reflections, and clean digital lighting. The look should be reminiscent of modern 3D animation or product visualization."
    },
    {
        id: "abstract",
        name: "Abstract",
        description: "Surreal patterns and artistic compositions.",
        instructions: "Focus on surreal compositions and non-representational patterns. Use artistic color palettes and experimental shapes. The goal is an evocative and visually intriguing abstract piece."
    },
    {
        id: "minimalist",
        name: "Minimalist",
        description: "Extreme clarity, negative space, and functional simplicity.",
        instructions: "Prioritize negative space and clean lines. Use a limited color palette. Every element should serve a clear purpose. Focus on sophisticated typography and balanced composition."
    },
    {
        id: "cyberpunk",
        name: "Cyberpunk",
        description: "High-tech noir with neon colors and urban grit.",
        instructions: "Incorporate neon lighting, high-contrast shadows, and urban technological details. Dominant colors should be magenta, cyan, and deep blues. Gritty, high-detail textures of metal and electronic components."
    },
    {
        id: "fashion",
        name: "Fashion Editorial",
        description: "High-fashion aesthetic with bold styling and lighting.",
        instructions: "Prioritize striking compositions and high-contrast editorial lighting. Focus on texture, silhouette, and avant-garde aesthetic. Should feel like a high-end magazine cover."
    },
    {
        id: "advertising",
        name: "Advertising Pro",
        description: "Optimized for clarity, impact, and brand recall.",
        instructions: "Focus on clear product presentation and high visual impact. Use professional studio lighting. Composition should draw the eye instantly to the key brand message or product."
    }
];

type SkillsModalProps = {
    open: boolean;
    onClose: () => void;
    selectedSkillId: string;
    onSelectSkill: (skillId: string) => void;
};

export default function SkillsModal({ 
    open, 
    onClose, 
    selectedSkillId, 
    onSelectSkill 
}: SkillsModalProps) {
    const [error, setError] = useState<string | null>(null);

    const handleApply = () => {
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
                            Creative Skills
                        </h2>
                        <p className="font-archivo mt-1 text-sm text-[#555]">
                            Select a specialized creative director to guide your generation process.
                        </p>
                    </div>
                </div>

                {/* Video Skills Group */}
                <div className="mb-4">
                    <h3 className="text-[10px] font-bold text-[#888] uppercase tracking-widest mb-3">Video Generation</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PREDEFINED_SKILLS.map((skill) => {
                            const isSelected = selectedSkillId === skill.id;
                            return (
                                <div 
                                    key={skill.id}
                                    onClick={() => {
                                        onSelectSkill(skill.id);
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
                </div>

                {/* Image Skills Group */}
                <div className="mb-6">
                    <h3 className="text-[10px] font-bold text-[#888] uppercase tracking-widest mb-3">Image & Visuals</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {IMAGE_SKILLS.map((skill) => {
                            const isSelected = selectedSkillId === skill.id;
                            return (
                                <div 
                                    key={skill.id}
                                    onClick={() => {
                                        onSelectSkill(skill.id);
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
