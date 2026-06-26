"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coins } from "lucide-react";
import DowngradeModal from "./downgrademodal";

type PricingModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
    currentPlanId?: string;
};

const PLAN_HIERARCHY: Record<string, number> = {
    "free": 0,
    "starter": 1,
    "plus": 2,
    "scale_300": 3,
    "scale_500": 4,
    "scale_1000": 5,
    "scale_2000": 6
};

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

export default function PricingModal({ id, open, onClose, currentPlanId = "free" }: PricingModalProps) {
    const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const [isDowngradeOpen, setIsDowngradeOpen] = useState(false);
    const [pendingDowngradeId, setPendingDowngradeId] = useState<string | null>(null);
    
    const tiers = billing === "monthly" ? monthlyTiers : annualTiers;

    const getButtonText = (tierId: string) => {
        if (isLoading === tierId) return "Processing...";
        if (tierId === currentPlanId) return "Current Plan";
        
        const currentScore = PLAN_HIERARCHY[currentPlanId] || 0;
        const targetScore = PLAN_HIERARCHY[tierId] || 0;
        
        return targetScore > currentScore ? "Upgrade Plan" : "Downgrade Plan";
    };

    const handleUpgrade = async (tierId: string) => {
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
            console.error("Pricing Modal Error:", err);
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

    return (
        <div
            id={id}
            className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-200 ${open
                ? "pointer-events-auto opacity-100 backdrop-blur-sm"
                : "pointer-events-none opacity-0"
                } bg-black/40`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`w-full max-w-4xl transform rounded-2xl bg-white/98 p-6 md:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
                    }`}
            >
                <div className="flex flex-wrap items-start justify-center gap-3">
                    <div>
                        <h2
                            id={`${id}-title`}
                            className="font-playfair text-3xl font-medium text-[#000] justify-center items-center text-center"
                        >
                            Pricing
                        </h2>
                        <p className="font-archivo mt-1 text-sm text-[#4b4b4b]">
                            Simple, transparent pricing for every creator
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="inline-flex rounded-xl border border-[#dcdcdc] bg-white p-1 text-sm font-archivo shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
                        <button
                            type="button"
                            onClick={() => setBilling("monthly")}
                            className={`relative px-5 py-2 font-semibold transition-colors duration-200 ${billing === "monthly"
                                ? "text-[#fff]"
                                : "text-[#3a3a3a]"
                                }`}
                        >
                            <span className="relative z-10">Monthly</span>
                            {billing === "monthly" && (
                                <motion.div
                                    layoutId="modalActiveTab"
                                    className="absolute inset-0 bg-[#C68E17] rounded-lg shadow-[0_8px_18px_rgba(0,0,0,0.08)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setBilling("annual")}
                            className={`relative px-5 py-2 font-semibold transition-colors duration-200 ${billing === "annual"
                                ? "text-white"
                                : "text-[#3a3a3a]"
                                }`}
                        >
                            <span className="relative z-10">
                                Annual{" "}
                                <span
                                    className={`font-archivo ml-2 text-[12px] font-medium transition-colors duration-200 ${billing === "annual" ? "text-white" : "text-[#1c9c4b]"
                                        }`}
                                >
                                    Save 20%
                                </span>
                            </span>
                            {billing === "annual" && (
                                <motion.div
                                    layoutId="modalActiveTab"
                                    className="absolute inset-0 bg-[#C68E17] rounded-lg shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {tiers.map((tier) => (
                        <div
                            key={`${billing}-${tier.name}`}
                            className={`relative flex h-full flex-col rounded-2xl border-1 bg-white px-5 pb-5 pt-5 shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition ${tier.badge
                                ? "border-[#C68E17] shadow-[0_18px_40px_rgba(124,58,237,0.2)]"
                                : "border-[#d9d9d9]"
                                }`}
                        >
                            {tier.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg bg-[#C68E17] px-4 py-1 text-xs font-medium text-white font-archivo">
                                    {tier.badge}
                                </div>
                            )}
                            <div className="font-playfair text-[20px] font-semibold text-[#000]">
                                {tier.name}
                            </div>
                            <p className="font-archivo mt-0.4 text-sm text-[#4b4b4b]">
                                {tier.description}
                            </p>
                            <div className="font-archivo mt-4 flex items-baseline gap-1 text-4xl font-semibold text-[#111]">
                                {tier.price}
                                <span className="text-base font-medium text-[#444]">
                                    {tier.cadenceSuffix}
                                </span>
                            </div>
                            <div className="mt-0 mb-6">
                                <div className="font-archivo mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#fff6e9] px-4 py-2 text-sm font-semibold text-[#c68e17]">
                                    <Coins className="w-5 h-5" />
                                    {tier.credits}
                                </div>
                                <ul className="font-archivo mt-4 space-y-2 text-sm text-[#2f2f2f]">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2">
                                            <span role="img" aria-hidden="true" className="text-[#1c9c4b]">
                                                ✓
                                            </span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleUpgrade(tier.id)}
                                disabled={!!isLoading || tier.id === currentPlanId}
                                className={`mt-auto w-full py-2.5 rounded-xl text-sm font-medium transition-colors duration-300 ${tier.badge
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-lg"
                                    : "bg-[#f5f5f5] text-[#333] hover:bg-[#e5e5e5]"
                                    } ${(isLoading === tier.id || tier.id === currentPlanId) ? "opacity-50 cursor-not-allowed" : ""}`}
                            >
                                {getButtonText(tier.id)}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <DowngradeModal 
                id="pricing-downgrade-confirm"
                open={isDowngradeOpen}
                onClose={() => setIsDowngradeOpen(false)}
                onConfirm={executeDowngrade}
                targetPlanName={pendingDowngradeId ? (pendingDowngradeId === "free" ? "Free" : pendingDowngradeId.charAt(0).toUpperCase() + pendingDowngradeId.slice(1)) : ""}
            />
        </div>
    );
}
