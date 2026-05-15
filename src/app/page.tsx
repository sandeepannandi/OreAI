"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Images, Layout, Video, Zap } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseClient } from "../lib/supabaseClient";
import SignInModal from "./signinmodal";
import FAQ from "./faq";
import CTA from "./cta";
import Features from "./features";
import Showcase from "./showcase";
import TeamsSection from "./teams-section";
import Pricing from "./pricing";
import HowItWorks from "./how-it-works";
import TermsModal from "./termsmodal";
import PrivacyModal from "./privacymodal";
import PricingModal from "./pricingmodal";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function Home() {
  const searchParams = useSearchParams();
  const initialSignInOpen = searchParams.get("signin") === "1";

  const [isModalOpen, setIsModalOpen] = useState(initialSignInOpen);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const modalId = useId();
  const termsModalId = useId();
  const privacyModalId = useId();
  const [placeholder, setPlaceholder] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const words = ["Brand Assets", "Product Shots", "Social Images", "Meta Ads", "Instagram Stories", "Ads", "Posts", "Brand Videos", "Merchandise"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  const websites = [
    "https://yourwebsite.com",
    "https://cursor.com",
    "https://linear.app",
    "https://stripe.com",
    "https://vercel.com",
    "https://apple.com"
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentSite = websites[placeholderIndex];

    const type = () => {
      if (!isDeleting) {
        setPlaceholder(currentSite.substring(0, placeholder.length + 1));
        if (placeholder.length === currentSite.length) {
          timer = setTimeout(() => setIsDeleting(true), 1500);
        } else {
          timer = setTimeout(type, 100);
        }
      } else {
        setPlaceholder(currentSite.substring(0, placeholder.length - 1));
        if (placeholder.length === 0) {
          setIsDeleting(false);
          setPlaceholderIndex((prev) => (prev + 1) % websites.length);
          timer = setTimeout(type, 500);
        } else {
          timer = setTimeout(type, 10);
        }
      }
    };

    timer = setTimeout(type, 100);
    return () => clearTimeout(timer);
  }, [placeholder, isDeleting, placeholderIndex]);

  useEffect(() => {
    let active = true;
    const fetchSession = async () => {
      const { data } = await supabaseClient.auth.getSession();
      if (!active) return;
      setIsAuthed(!!data.session);
      if (data.session) {
        setIsModalOpen(false);
      }
    };
    void fetchSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setIsAuthed(!!session);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="flex flex-col bg-black relative overflow-x-clip">
      {/* Background Elements relocated to sit behind sticky header */}
      <div className="hero-illustration absolute inset-0 z-0 h-[100vh] pointer-events-none" />
      <div className="absolute inset-0 z-0 h-[100vh] bg-gradient-to-b from-transparent via-black/65 to-black/90 pointer-events-none" />

      <Navbar 
        isAuthed={isAuthed} 
        isResourcesOpen={isResourcesOpen} 
        setIsResourcesOpen={setIsResourcesOpen} 
        onSignInClick={() => setIsModalOpen(true)}
      />

      <div className="relative min-h-screen overflow-x-clip text-[#000] pt-[76px]">
        <div className="relative z-10 flex min-h-[calc(100vh-76px)] flex-col px-5 pb-6 pt-6 md:px-10 lg:px-10">
          <main className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center">
              <h1 className="font-playfair text-5xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight md:leading-none text-[#fff] flex flex-col md:flex-row items-center justify-center md:gap-x-4">
                <span className="opacity-100">Creating</span>
                <div className="relative h-[1.18em] flex items-center overflow-hidden px-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={words[wordIndex]}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[#C68E17] italic md:whitespace-nowrap"
                    >
                      {words[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h1>
              <p className="font-playfair text-5xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-[#fff] mt-1 md:mt-2">
                made effortless
              </p>
            </div>

            <p className="font-archivo mt-5 max-w-[400px] text-sm leading-relaxed text-[#fff] md:text-[16px]">
              The AI agent that mines your website for style and constructs a living brand system and assets in seconds.
            </p>

            <div className="mt-8 w-full max-w-[500px]">
              <div className="flex items-center gap-3 rounded-xl border border-white/60 bg-white/95 px-2 py-2 shadow-[0_25px_55px_rgba(71,52,133,0.18)] backdrop-blur-sm">
                <input
                  aria-label="Website URL"
                  placeholder={placeholder}
                  className="flex-1 font-archivo bg-transparent text-[16px] text-[#000] ml-2 placeholder:text-[#b0b0b0] focus-visible:outline-none"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-lg bg-[#C68E17] text-white hover:bg-[#C68E17]/90 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68E17]"
                  aria-label="Submit website"
                  onClick={async () => {
                    const value = websiteUrl.trim();
                    const lower = value.toLowerCase();
                    const httpsPrefix = "https://";

                    // url parsing
                    if (!lower.startsWith(httpsPrefix)) {
                      return;
                    }

                    const rest = value.slice(httpsPrefix.length);
                    const host = rest.split("/")[0]; // up to first slash
                    if (!host || !host.includes(".")) {
                      return;
                    }
                    const { data } = await supabaseClient.auth.getSession();
                    if (!data.session) {
                      setIsModalOpen(true);
                    }
                  }}
                >
                  <ArrowIcon />
                </button>
              </div>
              <div className="mt-16 flex items-center justify-center gap-3">
                <div className="flex -space-x-2.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="relative h-7 w-7 rounded-full border-2 border-black overflow-hidden bg-[#1a1a1a]">
                      <Image
                        src={`/uploads/mem${i}.webp`}
                        alt={`Trusted brand ${i}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="font-archivo text-xs font-medium text-[#fff]/70">
                  Trusted by 1000+ brands
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>

      <HowItWorks />
      <div id="features">
        <Features />
      </div>
      <Showcase />
      <div id="teams">
        <TeamsSection onGetStarted={() => setIsModalOpen(true)} />
      </div>
      <div id="pricing">
        <Pricing 
          isAuthed={isAuthed}
          onUnauthenticated={() => setIsModalOpen(true)} 
        />
      </div>
      <div id="faq">
        <FAQ />
      </div>
      <CTA 
        isAuthed={isAuthed}
        onGetStarted={() => setIsModalOpen(true)}
      />

      <div className="relative z-[200]">
        <Footer 
          onTermsClick={() => setIsTermsOpen(true)} 
          onPrivacyClick={() => setIsPrivacyOpen(true)} 
        />
      </div>
      {/* Modals */}
      <SignInModal id={modalId} open={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <PricingModal id={"pricing-modal"} open={false} onClose={() => { }} />
      <TermsModal id={termsModalId} open={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <PrivacyModal id={privacyModalId} open={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

