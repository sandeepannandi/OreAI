"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function FlairComparisonPage() {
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
                            The Best Flair.ai Alternative<br className="hidden md:inline" /> for Brand Safe Design
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Flair.ai is excellent for product scene photography. But it stops at the image. Ore is the brand identity engine that takes you from product shot to complete marketing system — social, ads, and video — all on-brand automatically.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What Flair.ai does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Flair.ai carved out a real niche for e-commerce and product-first brands. Within its domain, it delivers.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["AI-generated product photography with realistic scene lighting", "Drag-and-drop canvas for arranging props and backdrops", "Strong inpainting for integrating product cutouts into generated backgrounds", "Good range of surface textures and material presets"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For brands launching products on Shopify and Instagram, Flair is efficient. The limitation is that modern brand marketing requires far more than polished product shots.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Flair.ai</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Primary Focus", ore: "Brand identity system", comp: "Product photography" },
                                        { label: "Workflow", ore: "Identity-mining / automatic", comp: "Drag-and-drop / prompting" },
                                        { label: "Format Support", ore: "Social, Ads, Video, Print", comp: "Mostly still images" },
                                        { label: "Brand Cohesion", ore: "Core DNA hard-coded", comp: "Scene-by-scene manual" },
                                        { label: "Learning Curve", ore: "Zero — URL is enough", comp: "Requires scene-building skill" },
                                        { label: "Free to try", ore: true, comp: true },
                                        { label: "Best for", ore: "Scaling an entire brand system", comp: "E-commerce product imagery" }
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
                            Flair asks you to build one scene at a time. Ore starts from your brand holistically then generates any asset type from that single identity core.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "One URL, your entire identity.", desc: "Share your website and Ore extracts your palette, typography, and visual language. That profile powers every asset you generate — no scene setup required." },
                                { title: "Beyond the product shot.", desc: "Social posts, display ads, brand videos, email headers. Everything shares the same foundation, so your brand looks coherent wherever it appears." },
                                { title: "No prompting expertise needed.", desc: "Ore works from your established brand identity, without requiring you to learn any new workflow at all." }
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
                            If your primary output is product photography with detailed prop styling and backdrop control, Flair remains a strong tool for that specific job.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But if you need to scale a complete brand marketing system — consistent content across social, paid ads, and video — Ore gives you the infrastructure Flair was never designed to provide.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every asset drops into a fully editable canvas. Fine-tune layouts, adjust copy, swap images, modify any element all within the same interface. The identity guardrails protect consistency without preventing creative experimentation. All exports are commercially ready and immediately deployable.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "How is Ore different from Flair.ai at a fundamental level?", a: "Flair.ai is a product photography tool — it places products into generated scenes beautifully. Ore is a brand identity engine — it mines your visual DNA and uses that to generate any marketing asset automatically. Different tools, different jobs." },
                                { q: "Can Ore generate product imagery too?", a: "Yes. Ore can incorporate product imagery within brand-consistent layouts — placing products within structured marketing assets that match your identity, not a generic AI-styled scene." },
                                { q: "Do I need prompting experience to use Ore?", a: "None required. Ore works from your brand identity profile. Describe what you need in plain language and Ore produces a compliant result automatically." }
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
