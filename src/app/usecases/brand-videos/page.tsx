"use client";

import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import { supabaseClient } from "../../../lib/supabaseClient";

export default function BrandVideosUsecasePage() {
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
                            Brand Videos That Look Like<br className="hidden md:inline" /> They Cost a Fortune
                        </h1>
                        <p className="font-archivo text-neutral-600 text-base mt-6 leading-relaxed">
                            Professional brand video production takes weeks and costs thousands. Ore compiles cinematic, brand-accurate motion assets in minutes, giving growing brands the video content they need without the production budget.
                        </p>
                        <div className="mt-8">
                            <button onClick={() => { window.location.href = "/"; }} className="bg-[#C68E17] text-white hover:bg-[#b07d14] font-semibold text-sm rounded-lg py-3 px-6 transition-all">
                                Start creating free
                            </button>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">What manual video production does well</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Manual post-production remains the right approach for high-budget, concept-driven campaigns that require unique cinematic storytelling.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {["Fine-grained control over detailed visual timelines and pacing", "Direct integration of custom soundtracks and complex audio design", "Perfect for high-budget, one-off cinematic commercial campaigns", "Unlimited creative expression with no generative constraints"].map((item, i) => (
                                <li key={i} className="flex items-start font-archivo text-neutral-800 text-md">
                                    <span className="text-[#C68E17] mr-3 font-bold text-lg leading-none">•</span><span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            For a few large campaigns annually, manual production is manageable. The problem is the volume of video content modern marketing demands, product launches, social shorts, ad variations, which manual workflows can't sustain at pace.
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
                                        { label: "Production Time", ore: "Minutes", comp: "Weeks" },
                                        { label: "Cost per Video", ore: "Included in subscription", comp: "Thousands per piece" },
                                        { label: "On-Brand Accuracy", ore: "Auto-mined from identity", comp: "Manual brand audits" },
                                        { label: "Iteration Speed", ore: "Instant recompile", comp: "Days for each revision" },
                                        { label: "Output Scalability", ore: "Dynamic & unlimited", comp: "Fixed by team capacity" },
                                        { label: "Best for", ore: "High-frequency marketing motion", comp: "Budget campaigns with actors" }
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
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">How Ore generates brand video</h2>
                        <p className="font-archivo text-neutral-600 text-md mb-6 leading-relaxed">
                            Where video editors hand you a complex timeline, Ore compiles directly from your brand identity. Describe what you need and get cinematic motion output instantly.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Mine style first.", desc: "Just like static assets, Ore starts by extracting your typography, colors, and identity to inform every rendering decision." },
                                { title: "Script using prompts.", desc: "Define pacing and sequence in plain language. Ore builds a motion storyboard and compiles the visual structure automatically." },
                                { title: "Compile in seconds.", desc: "Ore renders web-ready, high-fidelity video sequences customised to your brand, no timeline scrubbing required." }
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
                            If your campaign requires complex 3D animation or live-action actor shoots with physical locations, traditional studio production remains the correct choice.
                        </p>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            But for fast-paced motion graphics, social video loops, product launch reels, and brand pitch videos that need to look polished and on-brand, Ore gets you there at a fraction of the time and cost.
                        </p>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-playfair text-2xl md:text-3xl text-black font-medium mb-6">You still get full creative control</h2>
                        <p className="font-archivo text-neutral-600 text-md leading-relaxed">
                            Every video Ore generates is editable. Adjust timing, swap text, modify sequences, or tweak the visual weight of any element before export. The brand foundation is automatic, the creative direction is still yours. All exports are MP4-ready and commercially licensed.
                        </p>
                    </div>

                    <div className="mb-10 max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-black font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Is this a generic template renderer?", a: "No. Ore builds motion graphics using a code engine tailored to your specific brand identity parameters, not a shared template library. The output reflects your exact CSS, color tokens, and typography system." },
                                { q: "Can I export MP4 files?", a: "Yes. Ore supports both web-ready deployment and standard high-resolution MP4 exports, formatted correctly for the major social and advertising platforms you're publishing to." },
                                { q: "Does it support audio synchronisation?", a: "Yes. You can integrate audio tracks timeline-style, ensuring visual motion pacing aligns precisely with your chosen soundtrack, essential for social shorts and brand reels that need to feel professionally produced." }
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
