"use client";

import { useState } from "react";
import { Images } from "lucide-react";

type PricingModalProps = {
    id: string;
    open: boolean;
    onClose: () => void;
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

export default function PricingModal({ id, open, onClose }: PricingModalProps) {
    const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const tiers = billing === "monthly" ? monthlyTiers : annualTiers;

    const handleUpgrade = async (tierId: string) => {
        if (tierId === "free") return onClose();
        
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

    return (
        <div
            id={id}
            className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-200 ${open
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
                    <div className="inline-flex rounded-2xl border border-[#dcdcdc] bg-white p-1 text-sm font-archivo shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
                        <button
                            type="button"
                            onClick={() => setBilling("monthly")}
                            className={`relative px-5 py-2 font-semibold transition-all duration-200 ${billing === "monthly"
                                ? "rounded-2xl bg-[#C68E17] text-[#fff] shadow-[0_8px_18px_rgba(0,0,0,0.08)]"
                                : "text-[#3a3a3a]"
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            type="button"
                            onClick={() => setBilling("annual")}
                            className={`relative px-4 py-2 font-semibold transition-all duration-200 ${billing === "annual"
                                ? "rounded-xl bg-[#C68E17] text-white shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
                                : "text-[#3a3a3a]"
                                }`}
                        >
                            Annual{" "}
                            <span
                                className={`font-archivo ml-2 text-[12px] font-medium ${billing === "annual" ? "text-white" : "text-[#1c9c4b]"
                                    }`}
                            >
                                Save 20%
                            </span>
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
                                    <Images className="w-4 h-4" />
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
                                disabled={!!isLoading || tier.id === "free"}
                                className={`mt-auto w-full py-2.5 rounded-xl text-sm font-medium transition-colors duration-300 ${tier.badge
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-lg"
                                    : "bg-[#f5f5f5] text-[#333] hover:bg-[#e5e5e5]"
                                    } ${(isLoading === tier.id || tier.id === "free") ? "opacity-50 cursor-not-allowed" : ""}`}
                            >
                                {isLoading === tier.id ? "Processing..." : (tier.id === "free" ? "Current Plan" : "Upgrade Plan")}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
