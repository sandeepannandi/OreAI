"use client";

import { Images } from "lucide-react";
import { useState } from "react";

type Tier = {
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
        name: "Free",
        description: "Get started with Ore",
        price: "$0",
        cadenceSuffix: "",
        credits: "10 assets/month",
        features: ["10 assets per month", "Credits reset monthly", "1K-2K image generation", "PNG + JPG support"],
    },
    {
        name: "Starter",
        description: "For growing brands",
        price: "$20",
        cadenceSuffix: "/mo",
        credits: "100 assets/month",
        features: ["100 assets per month", "Credits reset monthly", "1K-2K image generation", "Limited Video Generation", "PNG + JPG support", "Limited brand chat"],
    },
    {
        name: "Plus",
        description: "For high volume creators",
        price: "$40",
        cadenceSuffix: "/mo",
        credits: "200 assets/month",
        badge: "Recommended",
        features: ["200 assets per month", "Credits reset monthly", "4K image generation", "Unlimited Video Generation", "Copy to Figma", "PNG + JPG + Vector support", "Unlimited brand chat"],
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

export default function Pricing() {
    const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
    const tiers = billing === "monthly" ? monthlyTiers : annualTiers;

    return (
        <section id="pricing" className="py-32 px-5 md:px-10 lg:px-20 bg-[#030303] border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6">
                        Pricing
                    </h2>
                    <p className="font-archivo text-white/50 text-sm max-w-lg mx-auto">
                        Simple, transparent pricing for every creator
                    </p>
                </div>

                <div className="flex items-center justify-center mb-12">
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {tiers.map((tier) => (
                        <div
                            key={`${billing}-${tier.name}`}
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
                                className={`w-full py-3 rounded-xl text-sm font-medium transition-all duration-300 font-archivo ${tier.badge
                                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-lg"
                                    : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
                                    }`}
                            >
                                {tier.name === "Free" ? "Get Started" : "Upgrade Plan"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
