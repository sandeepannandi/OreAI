"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useState, useEffect, useId } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import SignInModal from "../signinmodal";

export default function LicensesPage() {
    const [isAuthed, setIsAuthed] = useState(false);
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const modalId = useId();

    useEffect(() => {
        const fetchSession = async () => {
            const { data } = await supabaseClient.auth.getSession();
            setIsAuthed(!!data.session);
        };
        void fetchSession();
    }, []);

    return (
        <div className="flex flex-col bg-white min-h-screen">
            <Navbar 
                isAuthed={isAuthed} 
                isResourcesOpen={isResourcesOpen} 
                setIsResourcesOpen={setIsResourcesOpen} 
                onSignInClick={() => setIsModalOpen(true)}
            />

            <main className="flex-1 flex flex-col items-center pt-40 pb-24 px-5">
                <div className="max-w-3xl w-full">
                    {/* Header */}
                    <div className="mb-16 text-center">
                       
                        
                        <h1 className="font-playfair text-4xl md:text-5xl font-medium text-black mb-4">
                            Licenses & Credits
                        </h1>
                        <p className="font-archivo text-black/60 text-sm max-w-xl mx-auto">
                            Ore AI is built upon the collective creativity of the design community. We believe in transparency and giving credit where it's due. Below are the creators behind the visual assets used in our app.
                        </p>
                    </div>

                    {/* Credits Grid */}
                    <div className="space-y-8">
                        {/* Entry 1 */}
                        <div className="group border-b border-black/5 pb-10 last:border-0">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="space-y-2">
                                    <h3 className="font-playfair text-2xl font-semibold text-black">"Mined into a hard rock"</h3>
                                    <p className="font-archivo text-black/50 text-sm leading-relaxed">
                                        The illustration used in our extraction failure states to represent technical interruptions with a creative touch.
                                    </p>
                                    <div className="flex items-center gap-2 pt-2">
                                        <span className="font-archivo text-xs font-medium text-[#C68E17]">Creator</span>
                                        <span className="font-archivo text-sm text-black/80 font-medium line-clamp-1">Ghadeer</span>
                                    </div>
                                </div>
                                <Link 
                                    href="https://www.figma.com/@ghadeer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-black/[0.03] hover:bg-black/10 rounded-lg transition-all duration-300 group/btn shrink-0"
                                >
                                    <span className="font-archivo text-[13px] font-semibold text-black">Visit Profile</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-black" />
                                </Link>
                            </div>
                        </div>

                        {/* Entry 2 */}
                        <div className="group border-b border-black/5 pb-10 last:border-0">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="space-y-3">
                                    <h3 className="font-playfair text-2xl font-semibold text-black">"Upload Interface"</h3>
                                    <p className="font-archivo text-black/50 text-sm leading-relaxed">
                                        The illustration assets used in our upload components.
                                    </p>
                                    <div className="flex items-center gap-2 pt-2">
                                        <span className="font-archivo text-xs font-medium text-[#C68E17]">Creator</span>
                                        <span className="font-archivo text-sm text-black/80 font-medium line-clamp-1">Treetop</span>
                                    </div>
                                </div>
                                <Link 
                                    href="https://www.figma.com/@treetop"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-black/[0.03] hover:bg-black/10 rounded-lg transition-all duration-300 group/btn shrink-0"
                                >
                                    <span className="font-archivo text-[13px] font-semibold text-black">Visit Profile</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-black" />
                                </Link>
                            </div>
                        </div>

                        {/* Entry 3 */}
                        <div className="group border-b border-black/5 pb-10 last:border-0">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="space-y-3">
                                    <h3 className="font-playfair text-2xl font-semibold text-black">"Empty States"</h3>
                                    <p className="font-archivo text-black/50 text-sm leading-relaxed">
                                        The illustrations used across our empty state components to guide user interactions.
                                    </p>
                                    <div className="flex items-center gap-2 pt-2">
                                        <span className="font-archivo text-xs font-medium text-[#C68E17]">Creator</span>
                                        <span className="font-archivo text-sm text-black/80 font-medium line-clamp-1">Tana Hair Studio</span>
                                    </div>
                                </div>
                                <Link 
                                    href="https://www.figma.com/@tanahairstudio"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-black/[0.03] hover:bg-black/10 rounded-lg transition-all duration-300 group/btn shrink-0"
                                >
                                    <span className="font-archivo text-[13px] font-semibold text-black">Visit Profile</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-black" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-18 p-4 bg-[#C68E17]/5 rounded-xl border border-[#C68E17]/5">
                        <p className="font-archivo text-black/60 text-sm leading-relaxed text-center">
                            We always use open source illustration assets from Figma community registered under Creative Commons and give credit to the creators.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
            <SignInModal id={modalId} open={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
