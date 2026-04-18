"use client";

import { useState, useEffect } from "react";
import { Check, X, Images, Layout, Video, Zap } from "lucide-react";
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

export default function SocialMediaUsecasePage() {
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

            <main className="pt-20 pb-32">
                <div className="max-w-7xl mx-auto px-5">
                    {/* Hero Section */}
                    <div className="text-center mb-24 max-w-4xl mx-auto">
                        <h1 className="font-playfair text-4xl md:text-5xl font-medium text-white mb-6 leading-[1.4]">
                            Social Media Images That Actually <br />
                            <span className="italic text-[#C68E17]">Represent Your Brand.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            Stop compromising with generic templates. Ore's AI mines your brand DNA to construct high-fidelity social assets that feel custom-designed, not just copied.
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block font-archivo">Old Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Manual Template Adjustment</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed mb-6">
                                Spending hours in design tools, hand-picking colors, and resizing elements for every platform. The result is often fragmented and inconsistent with your core identity.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                                   <div className="bg-red-500/20 rounded border border-red-500/10 rotate-3"></div>
                                   <div className="bg-blue-500/20 rounded border border-blue-500/10 -rotate-2"></div>
                                   <div className="bg-green-500/20 rounded border border-green-500/10 rotate-1"></div>
                                   <div className="bg-purple-500/20 rounded border border-purple-500/10 -rotate-1"></div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block font-archivo">Ore Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Automated Brand-Native Scale</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed mb-6">
                                Ore constructs assets from the ground up using your brand's unique DNA. One prompt generates an entire set of platform-optimized images that are birth-right on-brand.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-2 w-full h-full">
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Images className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Layout className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Zap className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Check className="w-4 h-4 text-[#C68E17]/50" /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Comparison Table */}
                    <div className="mb-40">
                        <div className="text-center mb-16 px-4">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">Performance comparison</h2>
                            <p className="font-archivo text-white/60 text-sm max-w-2xl mx-auto">
                                Comparison of scaling social media content manually vs with Ore.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Criteria</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Manual</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Identity Alignment" manual="Weak / Ghosted" ore="1:1 Native" />
                            <ComparisonRow feature="Platform Coverage" manual="1 at a time" ore="Simultaneous" />
                            <ComparisonRow feature="Production Time" manual="Hours" ore="Seconds" />
                            <ComparisonRow feature="Style Enforcement" manual="Policing Required" ore="Hard-coded" />
                            <ComparisonRow feature="Creative Fidelity" manual="Template-limited" ore="Custom Generative" />
                        </div>
                    </div>

                    {/* How Ore Works - Steps */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">How we scale your style</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {[
                                {
                                    step: "01",
                                    title: "Mine Style",
                                    desc: "Simply share your URL. Ore deep-dives into your fonts, colors, and visual language to build a digital twin of your brand identity."
                                },
                                {
                                    step: "02",
                                    title: "Generate Globally",
                                    desc: "Describe what you need. Ore's engine hard-codes your identity into every pixel, generating set-ready assets for every social platform."
                                },
                                {
                                    step: "03",
                                    title: "Publish Native",
                                    desc: "Get assets that look custom-designed. Launch high-fidelity content across Instagram, X, and LinkedIn with zero manual effort."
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
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Use manual design if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You enjoy the manual pixel-pushing process.",
                                    "Your brand identity doesn't require consistency.",
                                    "You are only creating 1–2 assets per month."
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
                                    "You need assets that feel like they were custom-designed.",
                                    "You want 100% brand consistency across every platform.",
                                    "You value speed and high-conversion fidelity."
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
                                { q: "Are the images unique to my brand?", a: "Extremely. Ore doesn't use generic templates. It constructs visuals using your brand's specific color DNA, font hierarchy, and style language mined directly from your site." },
                                { q: "Which platforms are supported?", a: "Every major social platform. Ore automatically suggests and generates the correct aspect ratios and safe zones for Instagram, X, LinkedIn, and more." },
                                { q: "Can I edit the generated designs?", a: "Ore is built for high-speed, on-brand production. The output is refined enough to publish instantly, but we provide tools for fine-tuning the prompt context to shift the vibe." }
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
