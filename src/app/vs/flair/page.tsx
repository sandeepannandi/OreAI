"use client";

import { useState, useEffect } from "react";
import { Check, X, Images, Layout, Zap, Camera, Sparkles, Box } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import TermsModal from "../../termsmodal";
import PrivacyModal from "../../privacymodal";
import { supabaseClient } from "../../../lib/supabaseClient";

const ComparisonRow = ({ feature, flair, ore }: { feature: string; flair: string | boolean; ore: string | boolean }) => (
    <div className="grid grid-cols-3 py-6 border-b border-white/5 items-center gap-4">
        <div className="font-archivo text-sm text-white">{feature}</div>
        <div className="text-center font-archivo text-sm text-white flex justify-center">
            {typeof flair === "boolean" ? (flair ? <Check className="w-5 h-5 text-green-500/50" /> : <X className="w-5 h-5 text-red-500/50" />) : flair}
        </div>
        <div className="text-center font-archivo text-sm text-white font-medium flex justify-center">
            {typeof ore === "boolean" ? (ore ? <Check className="w-5 h-5 text-[#C68E17]" /> : <X className="w-5 h-5 text-red-500" />) : ore}
        </div>
    </div>
);

export default function FlairComparisonPage() {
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
                            The Flair.ai Alternative That Actually <br />
                            <span className="italic text-[#C68E17]">Masters Your Identity.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            Stop spending hours building scenes and engineering prompts for product shots. Ore mines your brand's DNA to generate cohesive, high-conversion assets across every channel automatically.
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block">Flair.ai</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Manual scene building for products</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed flex-grow">
                                Flair is great for product-focused photography, but it requires manual effort to build scenes and write complex prompts. It's built for individual shots, not for scaling your entire brand identity.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center mt-8">
                                <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                                   <div className="bg-emerald-500/10 rounded border border-emerald-500/20 rotate-2 flex items-center justify-center"><Box className="w-4 h-4 text-emerald-500/40" /></div>
                                   <div className="bg-teal-500/10 rounded border border-teal-500/20 -rotate-3 flex items-center justify-center"><Camera className="w-4 h-4 text-teal-500/40" /></div>
                                   <div className="bg-cyan-500/10 rounded border border-cyan-500/20 rotate-1 flex items-center justify-center"><Sparkles className="w-4 h-4 text-cyan-500/40" /></div>
                                   <div className="bg-blue-500/10 rounded border border-blue-500/20 -rotate-1 flex items-center justify-center"><Layout className="w-4 h-4 text-blue-500/40" /></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block">Ore AI</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Identity-first assets that scale with you</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed flex-grow">
                                Ore doesn't just place your product; it mines your brand's unique identity. Every asset generated is automatically hard-coded to your brand's DNA, from social posts to cinematic videos.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center mt-8">
                                <div className="grid grid-cols-2 gap-2 w-full h-full">
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Images className="w-4 h-4 text-[#C68E17]/40" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Layout className="w-4 h-4 text-[#C68E17]/40" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Zap className="w-4 h-4 text-[#C68E17]/40" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Check className="w-4 h-4 text-[#C68E17]/40" /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Comparison Table */}
                    <div className="mb-40">
                        <div className="text-center mb-16 px-4">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">Feature comparison</h2>
                            <p className="font-archivo text-white/60 text-sm max-w-2xl mx-auto">
                                Comparison of scaling your brand identity with Flair.ai vs Ore.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Features</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Flair.ai</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Primary Focus" flair="Product Photography" ore="Brand Identity" />
                            <ComparisonRow feature="Workflow" flair="Drag-and-drop / Prompting" ore="Identity-Mining / Automatic" />
                            <ComparisonRow feature="Format Support" flair="Mostly Stills" ore="Social, Ads, Video" />
                            <ComparisonRow feature="Learning Curve" flair="Requires Prompting Skills" ore="Zero Learning Curve" />
                            <ComparisonRow feature="Brand Cohesion" flair="Scene-by-Scene" ore="Core-DNA Hardcoded" />
                            <ComparisonRow feature="Asset Variety" flair="Limited Layouts" ore="Full Marketing Suite" />
                        </div>
                    </div>

                    {/* How Ore Works - Steps */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">How Ore simplifies identity</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {[
                                {
                                    step: "01",
                                    title: "Mine your Identity",
                                    desc: "Simply share your brand's core or a reference URL. Ore's AI deep-dives into your fonts, colors, and visual language to build a digital twin of your brand."
                                },
                                {
                                    step: "02",
                                    title: "Hard-code consistency",
                                    desc: "Forget manual adjustments. Our AI engine hard-codes your brand identity directly into the creation process. Every pixel is birth-right on-brand."
                                },
                                {
                                    step: "03",
                                    title: "Rapid Scale",
                                    desc: "Generate social posts, AI ads, and high-conversion videos in seconds. Scale your content without losing the 'premium' feel that normally requires a designer."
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
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Choose Flair.ai if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You specifically need high-end product photography.",
                                    "You enjoy manual 'drag and drop' scene building.",
                                    "You are comfortable with iterative prompt engineering."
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
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Choose Ore if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You want your brand DNA reflected in every single asset.",
                                    "You need to scale social, ads, and video content instantly.",
                                    "You want an 'identity engine' that works without manual input."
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
                                { q: "How is Ore different from Flair.ai?", a: "Flair.ai is a product photography tool focused on scene building. Ore is an identity-first AI engine that generates on-brand assets across social, video, and ads by mining your brand's core DNA." },
                                { q: "Does Ore handle product shots?", a: "Yes, but with a focus on identity. While Flair lets you build scenes manually, Ore automatically creates product assets that are hard-coded to your brand's specific style and colors." },
                                { q: "Do I need to learn prompting?", a: "No. Unlike tools that require complex prompts to get the right look, Ore understands your brand from a URL or reference and handles the technical generation for you." }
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
