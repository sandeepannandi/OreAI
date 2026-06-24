"use client";

import { motion } from "framer-motion";
import { Coins } from "lucide-react";
import { useState, useEffect } from "react";
import { supabaseClient } from "../lib/supabaseClient";
import DowngradeModal from "./downgrademodal";
import { SectionTag } from "../components/section-tag";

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
        credits: "2 credits/month",
        features: ["2 credits per month", "Credits reset monthly", "2K image generation", "PNG + JPG support"],
    },
    {
        id: "starter",
        name: "Starter",
        description: "For growing brands",
        price: "$29",
        cadenceSuffix: "/mo",
        credits: "100 credits/month",
        features: ["100 credits per month", "Credits reset monthly", "2K-4K image generation", "Limited Video Generation", "PNG + JPG support", "Limited brand chat"],
    },
    {
        id: "plus",
        name: "Plus",
        description: "For high volume creators",
        price: "$49",
        cadenceSuffix: "/mo",
        credits: "200 credits/month",
        badge: "Recommended",
        features: ["200 credits per month", "Credits reset monthly", "4K image generation", "Unlimited Video Generation", "PNG + JPG + SVG support", "Unlimited brand chat"],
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

const PLAN_HIERARCHY: Record<string, number> = {
    "free": 0,
    "starter": 1,
    "plus": 2,
    "scale_300": 3,
    "scale_500": 4,
    "scale_1000": 5,
    "scale_2000": 6
};

export default function Pricing({ onUnauthenticated, isAuthed }: PricingProps) {
    const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const [currentPlanId, setCurrentPlanId] = useState<string>("free");
    const [isDowngradeOpen, setIsDowngradeOpen] = useState(false);
    const [pendingDowngradeId, setPendingDowngradeId] = useState<string | null>(null);

    const tiers = billing === "monthly" ? monthlyTiers : annualTiers;

    const [scaleCredits, setScaleCredits] = useState(500);

    // Fetch current plan if authenticated
    useEffect(() => {
        async function fetchCurrentPlan() {
            if (!isAuthed) return;
            const { data: { session } } = await supabaseClient.auth.getSession();
            if (session?.user) {
                const { data } = await supabaseClient
                    .from("subscriptions")
                    .select("plan_id")
                    .eq("user_id", session.user.id)
                    .eq("status", "active")
                    .maybeSingle();
                
                if (data?.plan_id) {
                    setCurrentPlanId(data.plan_id);
                }
            }
        }
        fetchCurrentPlan();
    }, [isAuthed]);

    const getButtonText = (tierId: string) => {
        if (isLoading === tierId) return "Processing...";
        if (!isAuthed && tierId === "free") return "Get Started";
        if (tierId === currentPlanId) return "Current Plan";
        
        const currentScore = PLAN_HIERARCHY[currentPlanId] || 0;
        const targetScore = PLAN_HIERARCHY[tierId] || 0;
        
        return targetScore > currentScore ? "Upgrade Plan" : "Downgrade Plan";
    };

    const handleUpgrade = async (tierId: string) => {
        // Check authentication for all plans including Free
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session) {
            onUnauthenticated?.();
            return;
        }

        if (tierId === currentPlanId) return;
        
        const currentScore = PLAN_HIERARCHY[currentPlanId] || 0;
        const targetScore = PLAN_HIERARCHY[tierId] || 0;

        // Trigger Downgrade Modal for ANY lower plan (End of Cycle)
        if (targetScore < currentScore || tierId === "free") {
            setPendingDowngradeId(tierId);
            setIsDowngradeOpen(true);
            return;
        }

        // For Upgrades (Immediate)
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

    const executeDowngrade = async () => {
        if (!pendingDowngradeId) return;
        
        setIsLoading(pendingDowngradeId);
        try {
            // All downgrades at end of cycle work by cancelling the current subscription
            const response = await fetch('/api/subscription/cancel', { method: 'POST' });
            if (!response.ok) throw new Error('Cancellation failed');
        } catch (err) {
            console.error("Downgrade execution error:", err);
            throw err;
        } finally {
            setIsLoading(null);
            setPendingDowngradeId(null);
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
        <section id="pricing" className="py-32 px-5 md:px-10 lg:px-20">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <SectionTag text="Pricing" />
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6"
                    >
                        Simple Pricing
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-black/70 text-sm max-w-lg mx-auto"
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
                    <div className="inline-flex rounded-xl border border-black/10 bg-black/5 p-1 text-sm font-archivo">
                        <button
                            type="button"
                            onClick={() => setBilling("monthly")}
                            className={`relative px-6 py-2.5 rounded-lg font-semibold transition-colors duration-200 ${billing === "monthly"
                                ? "text-white"
                                : "text-black/40 hover:text-black"
                                }`}
                        >
                            <span className="relative z-10">Monthly</span>
                            {billing === "monthly" && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-[#C68E17] rounded-lg"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setBilling("annual")}
                            className={`relative px-6 py-2.5 rounded-lg font-semibold transition-colors duration-200 ${billing === "annual"
                                ? "text-white"
                                : "text-black/40 hover:text-black"
                                }`}
                        >
                            <span className="relative z-10">
                                Annual{" "}
                                <span className={`ml-2 text-[12px] font-medium transition-colors duration-200 ${billing === "annual" ? "text-white" : "text-[#1c9c4b]"}`}>
                                    Save 20%
                                </span>
                            </span>
                            {billing === "annual" && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-[#C68E17] rounded-lg"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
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
                            className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 bg-[#fafafa] hover:border-black/20 ${tier.badge ? "border-[#C68E17]" : "border-black/[0.08]"}`}
                        >
                            {tier.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-md bg-[#C68E17] px-4 py-1 text-xs font-medium text-white font-archivo">
                                    {tier.badge}
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="font-playfair text-[24px] font-semibold text-black mb-1">
                                    {tier.name}
                                </h3>
                                <p className="font-archivo text-sm text-black/60 leading-tight">
                                    {tier.description}
                                </p>
                            </div>

                            <div className="font-archivo flex items-baseline gap-1 text-4xl font-bold text-black mb-6">
                                {tier.price}
                                <span className="text-base font-medium text-black/50">
                                    {tier.cadenceSuffix}
                                </span>
                            </div>

                            <div className="mb-10 flex-grow">
                                <div className="font-archivo mb-6 inline-flex items-center gap-1.5 rounded-lg bg-[#C68E17]/20 px-4 py-2 text-sm font-semibold text-[#c68e17]">
                                    <Coins className="w-5 h-5" /> {tier.credits}
                                </div>

                                <ul className="font-archivo space-y-3.5 text-sm text-black">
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
                                disabled={!!isLoading || (isAuthed && tier.id === currentPlanId)}
                                className={`w-full py-3 rounded-xl text-sm font-medium transition-all duration-300 font-archivo ${
                                    isAuthed && tier.id === currentPlanId
                                        ? "bg-black/[0.05] text-black"
                                        : tier.badge
                                            ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-lg"
                                            : "bg-black/5 text-black hover:bg-black/10 border border-black/5"
                                    } ${(isLoading === tier.id || (isAuthed && tier.id === currentPlanId)) ? "opacity-50 cursor-not-allowed" : ""}`}
                            >
                                {getButtonText(tier.id)}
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
                    className="p-8 lg:p-0 rounded-3xl border border-black/[0.08] bg-[#fafafa] flex flex-col lg:flex-row gap-8 items-center hover:border-black/20 transition-all duration-300"
                >
                    <div className="flex-1 space-y-6 lg:p-12">
                        <div>
                            <h3 className="font-playfair text-3xl font-semibold text-black mb-2">Scale</h3>
                            <p className="font-archivo text-black/60 text-sm max-w-md">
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
                                <li key={feature} className="flex items-center gap-3 text-sm text-black font-archivo">
                                    <span className="text-[#1c9c4b]">✓</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="w-full lg:w-[400px] lg:p-8 space-y-8">
                        <div className="flex justify-between items-end">
                            <div className="space-y-1">
                                <div className="font-archivo text-4xl font-bold text-black">
                                    ${getScalePrice(scaleCredits)}
                                    <span className="text-base font-medium text-black/50 ml-1">
                                        {billing === "monthly" ? "/mo" : "/yr"}
                                    </span>
                                </div>
                                <div className="text-[12px] font-archivo text-black/50">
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
                                <span className="font-archivo text-sm font-semibold text-black">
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
                                        background: `linear-gradient(to right, #C68E17 0%, #C68E17 ${((scaleCredits === 300 ? 0 : scaleCredits === 500 ? 1 : scaleCredits === 1000 ? 2 : 3) / 3) * 100}%, rgba(0, 0, 0, 0.1) ${((scaleCredits === 300 ? 0 : scaleCredits === 500 ? 1 : scaleCredits === 1000 ? 2 : 3) / 3) * 100}%, rgba(0, 0, 0, 0.1) 100%)`
                                    }}
                                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-transparent accent-[#C68E17]"
                                />
                                <div className="absolute top-8 left-0 right-0 flex justify-between text-[10px] font-archivo text-black px-0.5">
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
                                disabled={!!isLoading || (isAuthed && `scale_${scaleCredits}` === currentPlanId)}
                                className={`w-full py-3 rounded-xl font-archivo font-medium text-sm transition-all duration-300 shadow-lg ${
                                    (isAuthed && `scale_${scaleCredits}` === currentPlanId) 
                                    ? "bg-black/[0.03] text-black cursor-not-allowed opacity-50" 
                                    : "bg-[#C68E17] text-white hover:bg-[#b07d14]"
                                }`}
                            >
                                {getButtonText(`scale_${scaleCredits}`)}
                            </button>
                            <a href="mailto:support@itsore.com" className="inline-block !text-black text-xs hover:underline! transition-opacity">
                                Contact us for more credits
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>

            <DowngradeModal 
                id="landing-downgrade-confirm"
                open={isDowngradeOpen}
                onClose={() => setIsDowngradeOpen(false)}
                onConfirm={executeDowngrade}
                targetPlanName={pendingDowngradeId ? (pendingDowngradeId === "free" ? "Free" : pendingDowngradeId.charAt(0).toUpperCase() + pendingDowngradeId.slice(1)) : ""}
            />
        </section>
    );
}
