"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function BloomComparisonPage() {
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
                            The Best Bloom AI Alternative<br className="hidden md:inline" /> for Brand Safe Design
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Bloom AI gives you access to visual styles, but those styles are shared by everyone using the platform. Ore gives you your brand's identity as the source. Every asset is uniquely yours, not borrowed from a popular preset.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What Bloom AI does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Bloom AI's accessible interface and visual style filtering make it useful for individual creators and casual content producers.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Quick application of visual filters and style treatments", "User-friendly interface for non-designers", "Good variety of aesthetic presets for general content", "Fast rendering for static canvas projects"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            The limitation surfaces when a brand needs its output to be consistently, recognisably its own, across channels, campaigns, and team members. Preset-based tools structurally can't guarantee that.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Bloom AI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Style Source", ore: "Your brand DNA", comp: "Shared preset library" },
                                        { label: "Setup Time", ore: "< 60s via URL mining", comp: "Manual config per asset" },
                                        { label: "Content Range", ore: "Social, Ads, Video", comp: "Static images only" },
                                        { label: "Brand Guardrails", ore: "Built-in compliance engine", comp: "None / manual only" },
                                        { label: "Identity Uniqueness", ore: "Unique to your brand", comp: "Shared with all preset users" },
                                        { label: "Free to try", ore: true, comp: true },
                                        { label: "Best for", ore: "Maintaining exact brand identity", comp: "Quick stylised imagery" }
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
                            Bloom borrows from a shared style library. Ore starts from something that belongs entirely to you, your actual hex codes, typefaces, and visual rhythms.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Your identity, extracted automatically.", desc: "Share your website URL and Ore builds a complete visual profile in under 60 seconds. Every asset from that point is anchored to your brand, not a shared preset." },
                                { title: "Compliance without policing.", desc: "Ore's brand guardrails are built into the generation layer. Off-brand assets become structurally impossible, not just discouraged." },
                                { title: "A full marketing suite.", desc: "Social posts, paid ads, brand video sequences, email imagery, all from the same identity core, all guaranteed to look like they belong together." }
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
                            For individual creators producing stylised imagery without a defined brand identity, Bloom AI is accessible and low friction.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But if your brand carries commercial and reputational value that needs protecting, a preset-based tool introduces real risk. Every asset that drifts toward a popular preset rather than your specific palette is brand equity eroding quietly. Ore eliminates that risk entirely.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every asset Ore generates lands on a fully editable canvas. Adjust typography, swap images, change layout hierarchy all within the same interface. The guardrails protect your identity; they don't restrict creativity. All exports are commercially ready.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "How is Ore fundamentally different from Bloom AI?", a: "Bloom AI applies shared aesthetic presets to imagery. Ore extracts your specific brand identity and makes that the source of every asset it generates. The result is output that's uniquely yours, not output that resembles a popular style shared by many other users." },
                                { q: "Can Ore maintain our brand identity across multiple team members?", a: "Yes, and this is one of Ore's core strengths. Every person on your team produces assets that draw from the same identity profile automatically. No individual interpretation, no manual colour-checking, no brand drift." },
                                { q: "Is Ore suitable for enterprise brand management?", a: "Absolutely. The compliance engine, the breadth of formats it supports, social, video, ads, print, and the scale at which it generates content make it well-suited for teams managing significant brand equity across multiple channels and markets." }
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
