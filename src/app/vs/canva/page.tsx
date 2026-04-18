"use client";

import { useState, useEffect } from "react";
import { Check, X, Images, Layout, Zap } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import TermsModal from "../../termsmodal";
import PrivacyModal from "../../privacymodal";
import { supabaseClient } from "../../../lib/supabaseClient";

const ComparisonRow = ({ feature, canva, ore }: { feature: string; canva: string | boolean; ore: string | boolean }) => (
    <div className="grid grid-cols-3 py-6 border-b border-white/5 items-center gap-4">
        <div className="font-archivo text-sm text-white">{feature}</div>
        <div className="text-center font-archivo text-sm text-white flex justify-center">
            {typeof canva === "boolean" ? (canva ? <Check className="w-5 h-5 text-green-500/50" /> : <X className="w-5 h-5 text-red-500/50" />) : canva}
        </div>
        <div className="text-center font-archivo text-sm text-white font-medium flex justify-center">
            {typeof ore === "boolean" ? (ore ? <Check className="w-5 h-5 text-[#C68E17]" /> : <X className="w-5 h-5 text-red-500" />) : ore}
        </div>
    </div>
);

export default function CanvaComparisonPage() {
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
                            The Canva Alternative That Actually <br />
                            <span className="italic text-[#C68E17]">Matches Your Brand.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            No more and the team always struggle for elements that stay on brand. And the result looks like Canva? Ore was created because your brand deserves more than "just a layout" - they deserve an identity.
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block">Canva</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Generic brand assets from Canva</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed flex-grow">
                                Canva is great for finding generic templates, but it's not built for your brand. You'll spend hours hand-picking elements and still end up with something that feels off-brand.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center mt-8">
                                <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                                   <div className="bg-blue-500/10 rounded border border-blue-500/20 rotate-2"></div>
                                   <div className="bg-purple-500/10 rounded border border-purple-500/20 -rotate-3"></div>
                                   <div className="bg-pink-500/10 rounded border border-pink-500/20 rotate-1"></div>
                                   <div className="bg-indigo-500/10 rounded border border-indigo-500/20 -rotate-1"></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block">Ore AI</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Ore that stays on brand elements for you</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed flex-grow">
                                Ore's AI was built to understand your identity first. Once we mine your style, every asset generated is automatically hard-coded to your brand's unique DNA.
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
                                Comparison after 1 month of building your brand manually vs with Ore.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Features</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Canva</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Identity Alignment" canva="Manual / Hand-picked" ore="Automatic / Hard-coded" />
                            <ComparisonRow feature="Brand Consistency" canva={false} ore={true} />
                            <ComparisonRow feature="Asset Quality" canva="Stocky Templates" ore="Custom Premium Fidelity" />
                            <ComparisonRow feature="Time to Create" canva="Minutes / Hours" ore="Seconds" />
                            <ComparisonRow feature="Social Images" canva="Manual / Fragmented" ore="Fully Automated" />
                            <ComparisonRow feature="Brand Videos" canva={false} ore="Built-in Engine" />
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
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Choose Canva if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You have time to hand-pick every element.",
                                    "You don't mind products looking like 'just a template'.",
                                    "Your brand identity changes frequently."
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
                                    "You want assets that feel like they were custom-designed.",
                                    "You need 100% brand consistency without manual policing.",
                                    "Your primary focus is content that converts, not just fills space."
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
                                { q: "Does Ore replace our designer?", a: "Not at all. Ore handles the repetitive, high-frequency creation tasks so your designer can focus on high-level strategy and complex campaigns." },
                                { q: "How long does it take to 'mine' a brand?", a: "Typically less than 60 seconds. Once you provide the brand URL, our AI builds your identity profile instantly." },
                                { q: "Is the content really better than Canva?", a: "Yes, because it's built specifically for you. Canva uses generic templates shared by millions; Ore generates custom premium fidelity assets unique to your DNA." }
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
