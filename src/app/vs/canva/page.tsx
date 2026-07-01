"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function CanvaComparisonPage() {
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const [isAuthed, setIsAuthed] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchSession = async () => {
            const { data } = await supabaseClient.auth.getSession();
            if (data.session) setIsAuthed(true);
        };
        void fetchSession();
    }, []);

    return (
        <div className="min-h-screen bg-white text-black">
            <Navbar isAuthed={isAuthed} isResourcesOpen={isResourcesOpen} setIsResourcesOpen={setIsResourcesOpen} onSignInClick={() => setIsModalOpen(true)} />

            <main className="pt-40 pb-32">
                <div className="max-w-3xl mx-auto px-5">

                    <div className="mb-20">
                        <h1 className="font-playfair text-4xl md:text-5xl lg:text-5xl font-medium text-black leading-tight">
                            The Best Canva Alternative<br className="hidden md:inline" /> for Brand Safe Design
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Canva is great for getting something done quickly. But when your brand has a real identity, generic templates start to feel like a liability. Ore generates marketing assets that are hard-coded to your exact brand DNA automatically, every time.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What Canva does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Canva democratised design. Its template library and drag-and-drop editor make it genuinely useful for small teams and early-stage brands.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Thousands of community-built templates across every format", "Easy drag-and-drop builder with a near-zero learning curve", "Built-in stock photo, icon, and video libraries", "Real-time team collaboration"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            The challenge emerges when a brand starts to scale and needs every asset to feel cohesive and unmistakably theirs — not borrowed from a shared template pool.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Canva</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Identity Alignment", ore: "Automatic / Hard-coded", comp: "Manual / Hand-picked" },
                                        { label: "Brand Consistency", ore: true, comp: false },
                                        { label: "Asset Quality", ore: "Custom premium fidelity", comp: "Generic shared templates" },
                                        { label: "Time to Create", ore: "Seconds", comp: "Minutes to hours" },
                                        { label: "Brand Video Engine", ore: "Built-in", comp: false },
                                        { label: "Free to try", ore: true, comp: true },
                                        { label: "Best for", ore: "Content that converts natively", comp: "Simple generic layouts" }
                                    ].map((row, idx) => (
                                        <tr key={idx} className="border-b border-black/5 last:border-none">
                                            <td className="py-4 px-6 font-medium text-neutral-800">{row.label}</td>
                                            <td className="py-4 px-6 bg-[#C68E17]/5 border-r border-[#C68E17]/10 font-semibold text-black">
                                                {typeof row.ore === "boolean" ? (row.ore ? <Check className="w-5 h-5 text-[#C68E17]" /> : <X className="w-5 h-5 text-red-500" />) : row.ore}
                                            </td>
                                            <td className="py-4 px-6 text-neutral-600">
                                                {typeof row.comp === "boolean" ? (row.comp ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500/50" />) : row.comp}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">Where Ore is different</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Ore doesn't hand you a blank template. It mines your brand's fonts, colors, and visual language — then generates every asset from that identity core automatically.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Describe, don't drag and drop.", desc: "Say what you need in plain language. Ore handles layout, font rendering, and color application automatically." },
                                { title: "Original, not reused.", desc: "Assets are generated from your unique identity profile. Two brands using Ore will never produce assets that look alike." },
                                { title: "Consistent across every channel.", desc: "LinkedIn banner, Instagram Story, display ad, brand video — all governed by the same identity rules, automatically." }
                            ].map((bullet, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="text-[#C68E17] font-bold text-lg leading-none mt-0.5">•</span>
                                    <span className="font-archivo text-neutral-800 text-md"><strong>{bullet.title}</strong>{" "}{bullet.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">When to use each</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-4 leading-relaxed">
                            Canva is a reasonable starting point for early-stage brands with no defined identity. If you're building something quickly and brand consistency isn't yet a priority, its template library is hard to beat.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But if your brand already has an established palette and design system, Canva will consistently disappoint — every new team member interprets it differently, and every template requires significant rework to look right. Ore makes brand compliance the default, not an afterthought.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every asset Ore generates lands on a fully editable canvas. Adjust typography, swap images, change layout hierarchy all within the same interface. The identity guardrails are on by default, but they're not a cage. All output is export-ready and commercially licensed.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Does Ore replace our in-house designer?", a: "Not at all. Ore handles the high-frequency, repetitive creation tasks — daily social content, ad variants, campaign imagery — so your designer can focus on strategy and complex work that requires human judgment." },
                                { q: "How long does it take to set up a brand in Ore?", a: "Typically less than 60 seconds. You provide your website URL and Ore's AI extracts your fonts, color palette, and visual style instantly. Every asset you generate from that point is automatically aligned to your brand." },
                                { q: "Is the output really better than Canva?", a: "Canva templates are used by millions of businesses, so your output will inevitably look similar to someone else's. Ore generates assets custom to your identity from the ground up — producing visual coherence and premium quality that generic templates can't match." }
                            ].map((f, i) => (
                                <div key={i} className="p-6">
                                    <h4 className="font-archivo text-black font-medium mb-3">{f.q}</h4>
                                    <p className="font-archivo text-black/50 text-md leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
            <SignInModal id="signin-modal" open={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
