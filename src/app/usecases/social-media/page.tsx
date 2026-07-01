"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function SocialMediaUsecasePage() {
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
                            Social Media Content That<br className="hidden md:inline" /> Never Goes Off-Brand
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Posting daily on social means producing high volumes of graphic content, fast. Manually resizing designs and policing brand colors across every format doesn't scale. Ore generates a full set of on-brand social creatives in seconds, consistent across every platform, every time.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What manual design does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Hand-crafted social design remains the right approach when you need something truly unique and have the time to create it.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Uncapped creative freedom over every canvas element", "Direct offline control over complex typographic compositions", "Perfect for one-off special occasion posts and campaign hero images", "Full ownership of the final file with no platform dependency"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For brands posting once a month, manual design is manageable. For brands posting daily across Instagram, LinkedIn, and TikTok, the manual approach creates a bottleneck that inevitably leads to brand inconsistency.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Manual Design</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Content Speed", ore: "Seconds per post", comp: "Hours per post" },
                                        { label: "Color Consistency", ore: "100% automatic", comp: "Easy to drift" },
                                        { label: "Format Resizing", ore: "Auto-crops all dimensions", comp: "Manual per platform" },
                                        { label: "Brand Guardrails", ore: "Built-in DNA protection", comp: "Down to individual judgment" },
                                        { label: "Free to try", ore: true, comp: true },
                                        { label: "Best for", ore: "Rapid daily consistent feeds", comp: "Custom illustrations and hero art" }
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
                            Where manual design forces you to resize each format yourself, Ore outputs every platform size simultaneously from the same single prompt.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Mine style, not layouts.", desc: "Share your URL. Ore extracts your palette and typography, aligning every output perfectly to your brand without configuration." },
                                { title: "Prompt to generate.", desc: "Describe what you're announcing — a product launch, a campaign, a seasonal offer. Ore structures the full visual set automatically." },
                                { title: "One-click resize.", desc: "Instantly scale from square Instagram feeds to portrait Stories and landscape LinkedIn headers without rebuilding a single element." }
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
                            If you need one-off illustrations, detailed hand-crafted artwork, or editorial-quality photography composites, manual design tools offer the right level of precision and control.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But for daily social posting, campaign launches, and maintaining a consistent visual identity across platform feeds, Ore removes the production bottleneck entirely and keeps your brand looking premium without the overhead.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every post Ore generates lands on an editable canvas. Change the copy, adjust the image, shift the layout all within the same interface. The brand foundation is automatic, the creative decision is always yours. Export directly and post the same day. Start free and generate your first post in under sixty seconds.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Can I edit the generated text on social posts?", a: "Yes. All text layers are rendered dynamically and remain fully editable after generation, change copy, resize fonts, or adjust spacing directly on the canvas without regenerating the asset." },
                                { q: "Is the branding consistent across all platforms?", a: "Yes. Ore uses the same brand identity core for every output, so your Instagram, LinkedIn, and X posts share the same visual DNA. They look like they belong to the same campaign because they were built from the same identity source." },
                                { q: "How fast is content generated?", a: "In under 10 seconds. Enter your topic or announcement, and Ore outputs a complete set of formatted, on-brand posts ready to review and export. The same brief that would take a designer an afternoon to produce is ready before your next meeting." }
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
