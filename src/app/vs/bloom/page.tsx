"use client";

import { useState, useEffect } from "react";
import { Check, X, Images, Layout, Zap, Flower, Sparkles, Wand2 } from "lucide-react";
import Navbar from "../../../components/navbar";
import Footer from "../../../components/footer";
import SignInModal from "../../signinmodal";
import TermsModal from "../../termsmodal";
import PrivacyModal from "../../privacymodal";
import { supabaseClient } from "../../../lib/supabaseClient";

const ComparisonRow = ({ feature, bloom, ore }: { feature: string; bloom: string | boolean; ore: string | boolean }) => (
    <div className="grid grid-cols-3 py-6 border-b border-white/5 items-center gap-4">
        <div className="font-archivo text-sm text-white">{feature}</div>
        <div className="text-center font-archivo text-sm text-white flex justify-center">
            {typeof bloom === "boolean" ? (bloom ? <Check className="w-5 h-5 text-green-500/50" /> : <X className="w-5 h-5 text-red-500/50" />) : bloom}
        </div>
        <div className="text-center font-archivo text-sm text-white font-medium flex justify-center">
            {typeof ore === "boolean" ? (ore ? <Check className="w-5 h-5 text-[#C68E17]" /> : <X className="w-5 h-5 text-red-500" />) : ore}
        </div>
    </div>
);

export default function BloomComparisonPage() {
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
                            The Bloom AI Alternative That Actually <br />
                            <span className="italic text-[#C68E17]">Owns Your Style.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            Bloom focuses on generic visual enhancement. Ore focuses on your brand's unique DNA. Why settle for "good lighting" when you can have absolute brand consistency across every pixel?
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block">Bloom AI</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Generalized visual content creation</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed flex-grow">
                                Bloom provides tools for creating AI visuals, but often lacks the deep architectural understanding of your specific brand identity. It's a tool for content, not a system for identity.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center mt-8">
                                <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                                   <div className="bg-rose-500/10 rounded border border-rose-500/20 rotate-2 flex items-center justify-center"><Flower className="w-4 h-4 text-rose-500/40" /></div>
                                   <div className="bg-pink-500/10 rounded border border-pink-500/20 -rotate-3 flex items-center justify-center"><Wand2 className="w-4 h-4 text-pink-500/40" /></div>
                                   <div className="bg-orange-500/10 rounded border border-orange-500/20 rotate-1 flex items-center justify-center"><Sparkles className="w-4 h-4 text-orange-500/40" /></div>
                                   <div className="bg-red-500/10 rounded border border-red-500/20 -rotate-1 flex items-center justify-center"><Layout className="w-4 h-4 text-red-500/40" /></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block">Ore AI</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Automated identity mining for brands</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed flex-grow">
                                Ore mines your brand's core elements—colors, fonts, and aesthetics—to create a digital twin. Every asset generated is hard-coded to stay within your brand's unique style constraints.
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
                                See why Ore is the superior choice for brand-first enterprises.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Features</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Bloom AI</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Style Control" bloom="Template-based" ore="DNA-driven / Hard-coded" />
                            <ComparisonRow feature="Setup Time" bloom="Manual configuration" ore="< 60s (URL Mining)" />
                            <ComparisonRow feature="Content Range" bloom="Static Images" ore="Social, Ads, Premium Video" />
                            <ComparisonRow feature="Automation" bloom="Semi-automatic" ore="Fully Automated Engine" />
                            <ComparisonRow feature="Brand Guardrails" bloom="None / Manual" ore="Built-in Compliance" />
                            <ComparisonRow feature="Output Fidelity" bloom="Generic AI Style" ore="Custom Premium Fidelity" />
                        </div>
                    </div>

                    {/* How Ore Works - Steps */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">The Ore Advantage</h2>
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
                            <h3 className="font-playfair text-2xl text-white font-medium mb-10">Choose Bloom AI if...</h3>
                            <ul className="space-y-5">
                                {[
                                    "You need quick, generic AI imagery.",
                                    "Brand-specific font and color consistency is optional.",
                                    "You prefer a more manual, tool-based workflow."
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
                                    "Your brand identity is your most valuable asset.",
                                    "You need total automation across social, video, and ads.",
                                    "You want your visuals to look custom-designed, not AI-generated."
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
                                { q: "How is Ore different from Bloom?", a: "Bloom is a visual generation tool. Ore is an identity engine. We don't just generate images; we mine your brand's DNA to ensure every asset is perfectly aligned with your established style." },
                                { q: "Can Ore handle brand colors and fonts better?", a: "Yes. Bloom often relies on prompt engineering for styles. Ore hard-codes your brand's specific hex codes and typography into the generation process itself." },
                                { q: "Is Ore for enterprise use?", a: "Absolutely. Ore is built for brands that cannot afford to go off-brand. Our built-in compliance and identity-first engine ensure premium fidelity at scale." }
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
