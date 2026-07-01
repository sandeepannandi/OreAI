"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function MidjourneyComparisonPage() {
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
                            The Best Midjourney Alternative<br className="hidden md:inline" /> for Brand Safe Design
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Midjourney produces stunning imagery, but it has no knowledge of your brand. Ore starts from the opposite direction: your established identity is the constraint that makes every output consistently yours, not just occasionally impressive.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What Midjourney does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Midjourney has produced some of the most remarkable AI-generated imagery to date. Its influence on the field is undeniable.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Exceptionally high-fidelity artistic image generation across a huge range of styles", "Powerful style parameters for experienced prompt engineers", "Outstanding for moodboarding, concept art, and creative exploration", "Continuous model improvements that consistently raise the quality ceiling"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For concept artists and creative directors exploring visual directions, Midjourney is exceptional. The challenge comes when you try to use it as a production tool for brand marketing, where consistency and identity compliance matter more than creative surprise.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Midjourney</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Starting point", ore: "Your brand URL or identity core", comp: "A complex styled text prompt" },
                                        { label: "Output format", ore: "Ready-to-use marketing asset", comp: "Flat unstructured image file" },
                                        { label: "Brand consistency", ore: true, comp: false },
                                        { label: "Text rendering", ore: "Native editable text layers", comp: "Baked into pixels, error-prone" },
                                        { label: "Learning curve", ore: "Near zero — URL is enough", comp: "High — requires prompt mastery" },
                                        { label: "Editable output", ore: "Live canvas with full layers", comp: "Static image, re-roll only" },
                                        { label: "Free to try", ore: true, comp: false },
                                        { label: "Best for", ore: "On-brand marketing asset production", comp: "Artistic illustration and concept art" }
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
                            Midjourney hands you something visually striking and asks what to do next. Ore hands you something brand-compliant and production-ready.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Mine, don't engineer.", desc: "Midjourney requires learning its parameter syntax — aspect ratios, style weights, negative prompts. Ore requires your website URL. Your identity is extracted automatically." },
                                { title: "Editable layers, not pixel art.", desc: "Every Midjourney output is a flat image. Ore produces assets with live editable text layers and adjustable layouts, refinement takes seconds, not re-genrations." },
                                { title: "Omnichannel by design.", desc: "Ore scales across social, ads, and brand video, all from one identity source. Midjourney produces one image at a time with no memory of your brand between sessions." }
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
                            Use Midjourney when creative exploration is the goal, concept art, illustrative hero imagery, moodboarding. Many teams use Midjourney at the discovery phase, then move production into tools that deliver brand-safe assets.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Use Ore when the goal shifts to production. Fifty on-brand campaign images, ten ad variants for A/B testing, a brand video that looks like it came from your creative team, Ore delivers that without the prompt-engineering overhead or brand consistency problem.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every asset Ore generates is delivered to a fully editable canvas. Modify layouts, adjust copy, swap images, refine any element all within the same interface. The brand guardrails protect your identity; they don't restrict creativity. Ore is free to try. No prompt engineering required.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "How is Ore fundamentally different from Midjourney?", a: "Midjourney is an artistic image generator — it has no knowledge of your brand and produces visually impressive outputs from prompted text. Ore is a brand identity engine — it mines your specific visual DNA and uses that to generate on-brand marketing assets automatically. One produces art; the other produces ready-to-use branded content." },
                                { q: "Can Ore render readable, brand-accurate text?", a: "Yes. Midjourney renders text as part of the image itself, which frequently produces spelling errors and layouts that can't be adjusted. Ore applies your brand fonts as native, editable text layers — crisp at any resolution and fully modifiable without regenerating the asset." },
                                { q: "Do I need any design or prompting experience?", a: "None at all. Midjourney rewards users who invest time in learning its parameter system. Ore requires only your website URL. Once your brand is mined, plain-language descriptions are sufficient, Ore handles every technical decision automatically." }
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
