"use client";

import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { useState } from "react";
import { supabaseClient } from "../lib/supabaseClient";

type Tier = {
    id: string;
    name: string;
    description: string;
    price: string;
    cadenceSuffix: string;
    badge?: string;
    credits: string;
    features: string[];
};

type PricingProps = {
    onUnauthenticated?: () => void;
    isAuthed?: boolean;
};

const monthlyTiers: Tier[] = [
    {
        id: "free",
        name: "Free",
        description: "Get started with Ore",
        price: "$0",
        cadenceSuffix: "",
        credits: "2 assets/month",
        features: ["2 assets per month", "Credits reset monthly", "2K image generation", "PNG + JPG support"],
    },
    {
        id: "starter",
        name: "Starter",
        description: "For growing brands",
        price: "$29",
        cadenceSuffix: "/mo",
        credits: "100 assets/month",
        features: ["100 assets per month", "Credits reset monthly", "2K-4K image generation", "Limited Video Generation", "PNG + JPG support", "Limited brand chat"],
    },
    {
        id: "plus",
        name: "Plus",
        description: "For high volume creators",
        price: "$49",
        cadenceSuffix: "/mo",
        credits: "200 assets/month",
        badge: "Recommended",
        features: ["200 assets per month", "Credits reset monthly", "4K image generation", "Unlimited Video Generation", "PNG + JPG + SVG support", "Unlimited brand chat"],
    },
];

const annualTiers: Tier[] = monthlyTiers.map((tier) => ({
    ...tier,
    price:
        tier.price === "$0"
            ? "$0"
            : `$${Math.round(Number(tier.price.replace("$", "")) * 12 * 0.8)}`,
    cadenceSuffix: "/yr",
}));

export default function Pricing({ onUnauthenticated, isAuthed }: PricingProps) {
    const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const tiers = billing === "monthly" ? monthlyTiers : annualTiers;

    const [scaleCredits, setScaleCredits] = useState(500);

    const handleUpgrade = async (tierId: string) => {
        // Check authentication for all plans including Free
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session) {
            onUnauthenticated?.();
            return;
        }

        if (tierId === "free") return;
        
        setIsLoading(tierId);
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ planId: tierId, billingCycle: billing })
            });

            if (!response.ok) throw new Error('Checkout failed');

            const { url } = await response.json();
            window.location.href = url;
        } catch (err) {
            console.error("Pricing Page Error:", err);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsLoading(null);
        }
    };

    const getScalePrice = (credits: number) => {
        const pricing: Record<number, number> = {
            300: 59,
            500: 100,
            1000: 160,
            2000: 280
        };
        const basePrice = pricing[credits] || 100;
        return billing === "annual" ? Math.round(basePrice * 12 * 0.8) : basePrice;
    };

    return (
        <section id="pricing" className="py-32 px-5 md:px-10 lg:px-20 bg-[#030303] border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6"
                    >
                        Pricing
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-white/50 text-sm max-w-lg mx-auto"
                    >
                        Simple, transparent pricing for every creator
                    </motion.p>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center justify-center mb-12"
                >
                    <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 text-sm font-archivo">
                        <button
                            type="button"
                            onClick={() => setBilling("monthly")}
                            className={`relative px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 ${billing === "monthly"
                                ? "bg-[#C68E17] text-white shadow-lg shadow-[#C68E17]/20"
                                : "text-white/40 hover:text-white"
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            type="button"
                            onClick={() => setBilling("annual")}
                            className={`relative px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 ${billing === "annual"
                                ? "bg-[#C68E17] text-white shadow-lg shadow-[#C68E17]/20"
                                : "text-white/40 hover:text-white"
                                }`}
                        >
                            Annual{" "}
                            <span className={`ml-2 text-[12px] font-medium ${billing === "annual" ? "text-white" : "text-[#1c9c4b]"}`}>
                                Save 20%
                            </span>
                        </button>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={`${billing}-${tier.name}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * index }}
                            className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 bg-white/[0.02] hover:border-white/20 ${tier.badge ? "border-[#C68E17] shadow-[0_18px_40px_rgba(198,142,23,0.1)]" : "border-white/[0.08]"}`}
                        >
                            {tier.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg bg-[#C68E17] px-4 py-1 text-xs font-medium text-white font-archivo">
                                    {tier.badge}
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="font-playfair text-[24px] font-semibold text-white mb-1">
                                    {tier.name}
                                </h3>
                                <p className="font-archivo text-sm text-white/40 leading-tight">
                                    {tier.description}
                                </p>
                            </div>

                            <div className="font-archivo flex items-baseline gap-1 text-4xl font-bold text-white mb-6">
                                {tier.price}
                                <span className="text-base font-medium text-white/40">
                                    {tier.cadenceSuffix}
                                </span>
                            </div>

                            <div className="mb-10 flex-grow">
                                <div className="font-archivo mb-6 inline-flex items-center gap-1.5 rounded-lg bg-[#C68E17]/20 px-4 py-2 text-sm font-semibold text-[#c68e17]">
                                    <Images className="w-4 h-4" /> {tier.credits}
                                </div>

                                <ul className="font-archivo space-y-3.5 text-sm text-white/50">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <span className="text-[#1c9c4b] mt-0.5" aria-hidden="true">✓</span>
                                            <span className="leading-tight">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleUpgrade(tier.id)}
                                disabled={!!isLoading || (tier.id === "free" && isAuthed)}
                                className={`w-full py-3 rounded-xl text-sm font-medium transition-all duration-300 font-archivo ${tier.badge
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-lg"
                                    : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
                                    } ${(isLoading === tier.id || (tier.id === "free" && isAuthed)) ? "opacity-50 cursor-not-allowed" : ""}`}
                            >
                                {isLoading === tier.id ? "Processing..." : (tier.id === "free" ? (isAuthed ? "Current Plan" : "Get Started") : "Upgrade Plan")}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Scale Plan Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="p-8 lg:p-0 rounded-3xl border border-white/[0.08] bg-white/[0.02] flex flex-col lg:flex-row gap-8 items-center hover:border-white/20 transition-all duration-300"
                >
                    <div className="flex-1 space-y-6 lg:p-12">
                        <div>
                            <h3 className="font-playfair text-3xl font-semibold text-white mb-2">Scale</h3>
                            <p className="font-archivo text-white/40 text-sm max-w-md">
                                Get lower per-credit rates for individuals, teams, and agencies with high-volume needs.
                            </p>
                        </div>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                            {[
                                "Team access",
                                "Collaborative workspaces",
                                "Pooled team credits",
                                "Bulk discounts on credits",
                                "Single invoice billing",
                                "Unlimited members, no per-seat fees"
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-white/60 font-archivo">
                                    <span className="text-[#1c9c4b]">✓</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="w-full lg:w-[400px] lg:p-8 space-y-8">
                        <div className="flex justify-between items-end">
                            <div className="space-y-1">
                                <div className="font-archivo text-4xl font-bold text-white">
                                    ${getScalePrice(scaleCredits)}
                                    <span className="text-base font-medium text-white/40 ml-1">
                                        {billing === "monthly" ? "/mo" : "/yr"}
                                    </span>
                                </div>
                                <div className="text-[12px] font-archivo text-white/40">
                                    Billed {billing === "monthly" ? "monthly" : "annually"}
                                </div>
                            </div>
                            {billing === "annual" && (
                                <span className="px-2 py-1 rounded-md bg-[#1c9c4b]/16 text-[#1c9c4b] text-[11px] font-semibold font-archivo">
                                    20% OFF
                                </span>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="font-archivo text-sm font-semibold text-white">
                                    {scaleCredits} credits/mo
                                </span>
                            </div>
                            <div className="relative pt-2 pb-6">
                                <input
                                    type="range"
                                    min="0"
                                    max="3"
                                    step="1"
                                    value={scaleCredits === 300 ? 0 : scaleCredits === 500 ? 1 : scaleCredits === 1000 ? 2 : 3}
                                    onChange={(e) => {
                                        const values = [300, 500, 1000, 2000];
                                        setScaleCredits(values[parseInt(e.target.value)]);
                                    }}
                                    style={{
                                        background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${((scaleCredits === 300 ? 0 : scaleCredits === 500 ? 1 : scaleCredits === 1000 ? 2 : 3) / 3) * 100}%, rgba(255, 255, 255, 0.1) ${((scaleCredits === 300 ? 0 : scaleCredits === 500 ? 1 : scaleCredits === 1000 ? 2 : 3) / 3) * 100}%, rgba(255, 255, 255, 0.1) 100%)`
                                    }}
                                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-transparent accent-[#C68E17]"
                                />
                                <div className="absolute top-8 left-0 right-0 flex justify-between text-[10px] font-archivo text-white/30 px-0.5">
                                    <span>300</span>
                                    <span>500</span>
                                    <span>1000</span>
                                    <span>2000</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 text-center">
                            <button 
                                onClick={() => handleUpgrade(`scale_${scaleCredits}`)}
                                disabled={!!isLoading}
                                className="w-full py-3 rounded-xl bg-[#C68E17] text-white font-archivo font-medium text-sm hover:bg-[#b07d14] transition-all duration-300 shadow-lg"
                            >
                                {isLoading === `scale_${scaleCredits}` ? "Processing..." : "Get Scale Plan"}
                            </button>
                            <a href="mailto:support@ore.ai" className="inline-block !text-white text-xs hover:opacity-80 transition-opacity">
                                Contact us for more credits
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
