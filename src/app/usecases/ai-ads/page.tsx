"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function AIAdsUsecasePage() {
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
                            AI Ad Creatives That Are<br className="hidden md:inline" /> Always On-Brand
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Running performance marketing at scale means producing dozens of creative variants, different formats, different copy angles, different audiences. Manual production can't keep up. Ore compresses weeks of creative work into minutes, keeping every ad hard-coded to your brand identity.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">The manual ad creative bottleneck</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Traditional ad creative production has a ceiling determined by human capacity. Manual workflows were built for quarterly campaigns, not today's always-on performance marketing.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Granular pixel-level control over every design element", "Direct integration of custom brand assets from existing design systems", "Full creative flexibility for experimental, concept-led layouts", "Permanent offline file ownership with no subscription dependency"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For a handful of campaigns annually, manual is manageable. The problem is that modern performance marketing demands a volume and velocity of creative output that manual workflows were never designed to sustain.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Manual Production</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Variant Generation", ore: "All formats, simultaneously", comp: "One at a time" },
                                        { label: "Brand Safety", ore: "Hard-coded identity guardrails", comp: "Depends on designer" },
                                        { label: "A/B Test Setup", ore: "Seconds", comp: "Hours to days" },
                                        { label: "Copy Integration", ore: "Auto-flow native text layers", comp: "Manual typesetting per variant" },
                                        { label: "Platform Safe Zones", ore: "Applied automatically", comp: "Manual verification required" },
                                        { label: "Best for", ore: "High-velocity performance marketing", comp: "One-off concept-led ad production" }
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
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">How Ore changes ad creative production</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Ore doesn't ask your team to produce fewer assets, it asks them to stop producing assets manually altogether. By automating compliant, conversion-structured ad creatives, it shifts your team's time from production to strategy.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Brand compliance in the generation layer.", desc: "Your hex codes, typefaces, and logo rules aren't a post-production check, they're baked into the engine. Every creative is structurally incapable of being off-brand." },
                                { title: "Describe the angle, not the layout.", desc: "Input your campaign message and audience context. Ore applies conversion-proven layout structures and optimises visual hierarchy automatically." },
                                { title: "All formats, all platforms, at once.", desc: "Square, portrait, landscape, banner, story, exported simultaneously with platform safe zones factored in automatically." }
                            ].map((bullet, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="text-[#C68E17] font-bold text-lg leading-none mt-0.5">•</span>
                                    <span className="font-archivo text-neutral-800 text-md"><strong>{bullet.title}</strong>{" "}{bullet.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">When manual production still makes sense</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-4 leading-relaxed">
                            Manual ad production remains the right approach for highly bespoke, concept-led campaigns where the creative idea itself is the differentiating factor, a major brand awareness campaign with unconventional creative direction, or a single hero ad requiring intricate custom illustration.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For the volume work, retargeting ads, seasonal promotions, ongoing A/B tests, platform resizing, Ore removes the bottleneck entirely, letting your team stay focused on work that requires their expertise.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">Your team still controls the final output</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Ore generates a production-ready starting point, not a locked file. Every creative lands on an editable canvas, adjust copy, reposition elements, swap imagery, refine the layout before export. The automation accelerates the first 80% of production; your team's judgment shapes the final result. All creatives are commercially licensed and campaign-ready.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Are these generic ad templates or custom to my brand?", a: "Generatively built from your specific brand identity profile, not pulled from a shared template library. Ore cross-references proven high-converting layout structures with your exact visual DNA, producing creatives that perform like tested formats but look uniquely like your brand." },
                                { q: "How does Ore handle ad copy and text placement?", a: "Ore applies your brand fonts as native, editable text layers, not as baked-in image pixels. Text scales correctly, remains editable after generation, and auto-flows within container boundaries without manual typesetting." },
                                { q: "Does Ore account for platform safe zones automatically?", a: "Yes. Ore's generation engine incorporates safe zone specifications for Meta, TikTok, Google Display, and LinkedIn, so your headlines and key visuals are never cut off by UI overlays or platform cropping. Automatic, not a manual step." }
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
