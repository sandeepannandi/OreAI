"use client";

import { useState, useEffect } from "react";
import { Check, X, Film, PlayCircle, MonitorPlay, Clapperboard } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import TermsModal from "../../termsmodal";
import PrivacyModal from "../../privacymodal";
import { supabaseClient } from "../../../lib/supabaseClient";

const ComparisonRow = ({ feature, manual, ore }: { feature: string; manual: string | boolean; ore: string | boolean }) => (
    <div className="grid grid-cols-3 py-6 border-b border-white/5 items-center gap-4">
        <div className="font-archivo text-sm text-white">{feature}</div>
        <div className="text-center font-archivo text-sm text-white flex justify-center">
            {manual}
        </div>
        <div className="text-center font-archivo text-sm text-white font-medium flex justify-center">
            {typeof ore === "boolean" ? (ore ? <Check className="w-5 h-5 text-[#C68E17]" /> : <X className="w-5 h-5 text-red-500" />) : ore}
        </div>
    </div>
);

export default function BrandVideosUsecasePage() {
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const [isAuthed, setIsAuthed] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTermsOpen, setIsTermsOpen] = useState(false);
    const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

    useEffect(() => {
        const fetchSession = async () => {
            const { data } = await supabaseClient.auth.getSession();
            if (data.session) setIsAuthed(true);
        };
        void fetchSession();
    }, []);

    return (
        <div className="min-h-screen bg-[#030303] text-white selection:bg-[#C68E17]/30">
            <Navbar 
                isAuthed={isAuthed} 
                isResourcesOpen={isResourcesOpen} 
                setIsResourcesOpen={setIsResourcesOpen} 
                onSignInClick={() => setIsModalOpen(true)}
            />

            <main className="pt-40 pb-32">
                <div className="max-w-7xl mx-auto px-5">
                    {/* Hero Section */}
                    <div className="text-center mb-24 max-w-4xl mx-auto">
                        <h1 className="font-playfair text-4xl md:text-5xl font-medium text-white mb-6 leading-[1.4]">
                            Cinematic Brand Videos <br />
                            <span className="italic text-[#C68E17]">Without The Agency.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            Stop spending heavily on slow motion-asset production. Ore's AI video engine translates your brand identity into cinematic motion, generating high-conversion videos entirely in code.
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block font-archivo">Old Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Lengthy Scopes & Rendering</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed mb-6">
                                Iterating with external video editors, waiting days for initial renders, only to realize the pacing is off and the fonts don't actually match your website.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="flex flex-col gap-3 w-full max-w-[200px] opacity-40">
                                   <div className="h-6 w-full bg-white/40 rounded-full animate-pulse blur-[1px]"></div>
                                   <div className="h-6 w-4/5 bg-white/40 rounded-full animate-pulse blur-[1px]"></div>
                                   <div className="h-6 w-5/6 bg-blue-500/40 rounded-full animate-pulse blur-[1px]"></div>
                                   <div className="h-6 w-full bg-white/40 rounded-full animate-pulse blur-[1px]"></div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block font-archivo">Ore Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Generative Video Code</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed mb-6">
                                Provide your script, lock in pacing, and simply compile. The output is a web-ready, high-fidelity cinematic video built perfectly atop your brand's unique design system.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-2 w-full h-full">
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Clapperboard className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><PlayCircle className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Film className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><MonitorPlay className="w-4 h-4 text-[#C68E17]/50" /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Comparison Table */}
                    <div className="mb-40">
                        <div className="text-center mb-16 px-4">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">Production comparison</h2>
                            <p className="font-archivo text-white/60 text-sm max-w-2xl mx-auto">
                                Comparison of scaling video production manually vs with Ore.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Criteria</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Manual</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Production Time" manual="Weeks" ore="Minutes" />
                            <ComparisonRow feature="Cost per Video" manual="Thousands" ore="Included in Subs" />
                            <ComparisonRow feature="Asset Sync" manual="Manual Audits" ore="Auto-mined Code" />
                            <ComparisonRow feature="Iteration Speed" manual="Days for Revision" ore="Instant Compile" />
                            <ComparisonRow feature="Export Quality" manual="Fixed Flattened" ore="Dynamic & Scalable" />
                        </div>
                    </div>

                    {/* How Ore Works - Steps */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">How we scale your video</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {[
                                {
                                    step: "01",
                                    title: "Mine Style",
                                    desc: "Just like images, Ore starts by extracting your typography, colors, and core visual identity to inform the video rendering bounds."
                                },
                                {
                                    step: "02",
                                    title: "Script & Sequence",
                                    desc: "Leverage our AI co-pilot to define pacing and build a motion storyboard purely using prompts and intelligent code snippets."
                                },
                                {
                                    step: "03",
                                    title: "Render Cinematic",
                                    desc: "Hit compile. Ore instantly renders web-ready, 60fps cinematic video sequences customized globally for your brand."
                                }
                            ].map((s, i) => (
                                <div key={i} className="flex flex-col gap-6 p-4 rounded-[1rem]">
                                    <span className="font-playfair text-5xl text-[#C68E17] opacity-30 italic">{s.step}</span>
                                    <h4 className="font-playfair text-2xl text-white font-medium">{s.title}</h4>
                                    <p className="font-archivo text-white/40 leading-relaxed text-sm">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Which is right for you? */}
                    <div className="mb-40 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-[1rem] overflow-hidden max-w-5xl mx-auto border border-white/5">
                        <div className="bg-[#030303] p-10 md:p-10">
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Use manual video if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You need complex 3D character animation.",
                                    "You have a massive agency budget for live-action shoots.",
                                    "You only release 1 to 2 brand videos per year."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-white font-archivo text-sm">
                                        <X className="w-4 h-4 mt-0.5 text-red-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-[#030303] p-10 md:p-10 relative">
                            <div className="absolute inset-0 bg-[#C68E17]/5 pointer-events-none" />
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Use Ore if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You need high-frequency social and ad video output.",
                                    "You want motion assets tied directly to your live website code.",
                                    "You optimize for high-conversion and rapid marketing iteration."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-white font-archivo text-sm">
                                        <Check className="w-4 h-4 mt-0.5 text-[#C68E17]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="mb-10 max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-4xl text-white font-medium">Common questions</h2>
                        </div>
                        <div className="space-y-0">
                            {[
                                { q: "Is this a generic template renderer?", a: "No, Ore builds motion graphics using a robust code engine tailored exactly to your brand CSS and identity parameters." },
                                { q: "Can I export MP4 files?", a: "Yes, Ore allows seamless web deployment as well as standard high-resolution MP4 exports for social media platforms." },
                                { q: "Does it support audio synchronization?", a: "Yes, you can integrate high-fidelity audio tracks timeline-style to ensure perfect pacing alongside your visual motion." }
                            ].map((f, i) => (
                                <div key={i} className="p-6">
                                    <h4 className="font-archivo text-white font-medium mb-3">{f.q}</h4>
                                    <p className="font-archivo text-white/50 text-sm leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer 
                onTermsClick={() => setIsTermsOpen(true)} 
                onPrivacyClick={() => setIsPrivacyOpen(true)} 
            />

            <SignInModal id="signin-modal" open={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <TermsModal id="terms-modal" open={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
            <PrivacyModal id="privacy-modal" open={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
        </div>
    );
}
