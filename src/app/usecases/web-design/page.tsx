"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function WebDesignUsecasePage() {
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
                            AI Web Design and Landing Pages that are always On-Brand
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Designing custom landing pages and web mockups manually takes days of pixel-pushing. Ore extracts your brand identity and generates clean, high-performance, responsive landing pages in seconds, automatically.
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
                            Traditional manual web design is important when you are building highly customized interactive art sites or experimental WebGL experiences.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Custom code integrations and unique 3D experimental layouts", "Deep precision and layout structure fine-tuning for complex SaaS user flows", "Perfect for high-budget, bespoke digital branding campaigns", "Complete control over manual developer handoff files"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For complex software interfaces where unique animations are critical, traditional web design is ideal. However, for marketing campaigns, product validation, and fast-paced landing page tests, the manual route introduces unnecessary delay and style drift.
                        </p>
                    </div>

                    <div className="mb-20 border border-black/5 rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse font-archivo text-sm">
                                <thead>
                                    <tr className="border-b border-black/5 bg-[#fafafa]">
                                        <th className="py-4 px-6 font-medium text-neutral-500"></th>
                                        <th className="py-4 px-6 font-semibold text-black bg-[#C68E17]/5 border-r border-[#C68E17]/10">Ore</th>
                                        <th className="py-4 px-6 font-medium text-neutral-500">Manual Agency Design</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: "Turnaround Time", ore: "Seconds", comp: "Weeks" },
                                        { label: "Brand DNA Sync", ore: "100% Automatic", comp: "Re-created manually" },
                                        { label: "Revisions", ore: "Instant on canvas", comp: "Days per review loop" },
                                        { label: "Cost", ore: "Included in subscription", comp: "Thousands per project" },
                                        { label: "Responsive Layout", ore: true, comp: true },
                                        { label: "Best for", ore: "Rapid landing pages and mockups", comp: "Bespoke experimental 3D websites" }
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
                            Ore does not make you configure grids, margins, or CSS styling rule sheets from scratch. It mines your target URL, establishes your styling blueprint, and designs consistent layouts dynamically.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Mine, don't draft.", desc: "Provide your URL and Ore instantly pulls your typography, colors, and design identity. Every generated UI element respects your brand rules." },
                                { title: "Prompt to design.", desc: "Skip the blank canvas tools. Describe who you are selling to and let Ore construct high-conversion visual mockups instantly." },
                                { title: "Mobile-first automatically.", desc: "Ore handles layout scaling on all viewports, ensuring your page sections translate perfectly between desktop monitors and smartphone screens." }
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
                            If you are designing a product interface with specialized interactivity requirements, traditional team collaboration and code frameworks are the correct approach.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But if you want to deploy landing pages, campaign pages, marketing validation flows, and on-brand web headers quickly without waiting on development backlogs, Ore is the fastest way to get it done.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every generated responsive block lands on a fully editable live canvas. Adjust spacing, change copy, swap branding imagery, and modify layout blocks with total freedom. The automation gives you speed, the editable workspace ensures style alignment. All designs are ready to deploy.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Can I customize the generated web elements?", a: "Yes. All headers, body text, buttons, and visual layers remain fully interactive and editable directly on the canvas so you can adjust them immediately." },
                                { q: "Is the branding consistent with my main website?", a: "Yes. Ore automatically mines your CSS, logos, and fonts from your existing domain URL. Every layout generated matches your visual DNA exactly." },
                                { q: "How long does it take to render a landing page?", a: "Less than 10 seconds. Simply describe your product offering or campaign topic, and Ore compiles a formatted mockup ready to edit and deploy." }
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
