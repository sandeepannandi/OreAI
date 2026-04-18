"use client";

import { useState, useEffect } from "react";
import { Check, X, TrendingUp, Target, PenTool, MousePointerClick } from "lucide-react";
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

export default function AIAdsUsecasePage() {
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
                            AI Ads That Convert While <br />
                            <span className="italic text-[#C68E17]">Protecting Your Brand.</span>
                        </h1>
                        <p className="font-archivo max-w-2xl mx-auto text-white/60 text-sm md:text-sm leading-relaxed">
                            Stop burning money on ad creative that doesn't look like you. Ore constructs high-throughput ad variants that preserve your core identity and maximize ROAS.
                        </p>
                    </div>

                    {/* Side-by-Side Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-30 max-w-5xl mx-auto">
                        <div className="p-6 rounded-[1rem] bg-white/[0.02] border border-white/5">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-white/30 font-bold mb-6 block font-archivo">Old Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Manual A/B Iteration</h3>
                            <p className="font-archivo text-white/40 text-sm leading-relaxed mb-6">
                                Endlessly tweaking files to test a new headline or button color. By the time you generate enough variants to test, the campaign opportunity has passed.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                                   <div className="bg-orange-500/20 rounded border border-orange-500/10 rotate-2"></div>
                                   <div className="bg-red-500/20 rounded border border-red-500/10 -rotate-3"></div>
                                   <div className="bg-yellow-500/20 rounded border border-yellow-500/10 rotate-1"></div>
                                   <div className="bg-rose-500/20 rounded border border-rose-500/10 -rotate-1"></div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-[1rem] bg-white/[0.03] border border-[#C68E17]/20 relative overflow-hidden">
                            <span className="font-archivo text-[10px] tracking-[0.2em] uppercase text-[#C68E17] font-bold mb-6 block font-archivo">Ore Way</span>
                            <h3 className="font-playfair text-2xl text-white font-medium mb-4">Generative Performance Variants</h3>
                            <p className="font-archivo text-white/50 text-sm leading-relaxed mb-6">
                                One prompt instantly scales into a dozen conversion-optimized variants. Test rapidly across platforms without ever breaking your brand's style guidelines.
                            </p>
                            <div className="aspect-[16/10] flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-2 w-full h-full">
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><Target className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><MousePointerClick className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><PenTool className="w-4 h-4 text-[#C68E17]/50" /></div>
                                   <div className="bg-[#C68E17]/20 rounded border border-[#C68E17]/30 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-[#C68E17]/50" /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Comparison Table */}
                    <div className="mb-40">
                        <div className="text-center mb-16 px-4">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">Performance comparison</h2>
                            <p className="font-archivo text-white/60 text-sm max-w-2xl mx-auto">
                                Comparison of scaling ad variants manually vs with Ore.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto p-4 md:p-6">
                            <div className="grid grid-cols-3 pb-8 border-b border-white/10 items-center gap-4 mb-4">
                                <div className="font-archivo text-lg text-white font-medium">Criteria</div>
                                <div className="text-center font-archivo text-lg text-white font-medium">Manual</div>
                                <div className="text-center font-archivo text-lg text-[#C68E17] font-medium">Ore</div>
                            </div>
                            <ComparisonRow feature="Variant Generation" manual="1 by 1" ore="Simultaneous" />
                            <ComparisonRow feature="Brand Safety" manual="High Risk" ore="Hard-coded" />
                            <ComparisonRow feature="A/B Test Setup" manual="Hours" ore="Seconds" />
                            <ComparisonRow feature="Creative Flexibility" manual="Limited by Time" ore="Infinite Scales" />
                            <ComparisonRow feature="Copy Integration" manual="Manual Typesetting" ore="Auto-flow Layouts" />
                        </div>
                    </div>

                    {/* How Ore Works - Steps */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-6">How we scale your ads</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {[
                                {
                                    step: "01",
                                    title: "Mine Style",
                                    desc: "Simply share your URL. Ore extracts your exact hex codes, typography, and visual assets to ensure total brand fidelity."
                                },
                                {
                                    step: "02",
                                    title: "Define Angles",
                                    desc: "Input your offers and target audiences. Ore combines your brand DNA with conversion-optimized advertising layouts."
                                },
                                {
                                    step: "03",
                                    title: "Generate Variants",
                                    desc: "Instantly export dozens of exact-match ad creatives ready for delivery to Facebook, Google, and TikTok."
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
                                    "You only run one ad at a time.",
                                    "You enjoy manual resizing for 15+ aspect ratios.",
                                    "Brand identity doesn't matter for your conversions."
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
                                    "You need rapid A/B test generation at scale.",
                                    "You want to lower CPA with unified brand consistency.",
                                    "You run fast-paced omnichannel marketing campaigns."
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
                                { q: "Are these standard ad templates?", a: "No, they are generatively built based on your specific visual identity. We cross-reference high-converting structural layouts with your custom brand DNA." },
                                { q: "Can I adjust the generated ad copy automatically?", a: "Yes. Ore's engine dynamically scales and auto-flows text based on length and container size, avoiding painful manual typesetting." },
                                { q: "Do the ads include specific platform safe zones?", a: "Absolutely. Ore automatically factors in safe zones for Instagram Stories, TikTok, and other platforms so your text is never cut off." }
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
