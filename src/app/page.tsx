"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DotPattern } from "./dotpattern";
import { supabaseClient } from "../lib/supabaseClient";
import SignInModal from "./signinmodal";
import Features from "./features";
import Showcase from "./showcase";
import Pricing from "./pricing";
import FAQ from "./faq";
import TermsModal from "./termsmodal";
import PrivacyModal from "./privacymodal";
import PricingModal from "./pricingmodal";

export default function Home() {
  const searchParams = useSearchParams();
  const initialSignInOpen = searchParams.get("signin") === "1";

  const [isModalOpen, setIsModalOpen] = useState(initialSignInOpen);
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

  const words = ["Brand Assets", "Product Shots", "Meta Ads", "Ads", "Instagram Stories", "Posts", "Brand Videos", "Merch"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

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
      if (data.session) {
        setIsAuthed(true);
        setIsModalOpen(false);
      }
    };
    void fetchSession();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col bg-black relative">
      {/* Background Elements relocated to sit behind sticky header */}
      <div className="hero-illustration absolute inset-0 z-0 h-[100vh] pointer-events-none" />
      <div className="absolute inset-0 z-0 h-[100vh] bg-gradient-to-b from-transparent via-black/65 to-black/90 pointer-events-none" />

      <header className="sticky top-0 z-20 w-full flex items-start justify-between px-5 py-4 md:px-10 lg:px-6 bg-transparent transition-all duration-300 pointer-events-none">
        {/* Left: Brand Logo Block */}
        <div className="flex items-center gap-3 backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <Image
            src="/icon.png"
            alt="Ore logo"
            width={20}
            height={20}
            className="h-5 w-5 rounded-md"
            priority
          />
          <span className="font-archivo text-lg font-semibold text-[#fff]">
            Ore
          </span>
        </div>

        {/* Right: Navigation Block */}
        <nav className="font-archivo flex items-center gap-6 text-sm font-medium text-[#fff] backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-3 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <button
            type="button"
            onClick={() => {
              document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[#fff] cursor-pointer ml-4"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => {
              document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[#fff] cursor-pointer"
          >
            FAQ
          </button>
          <button
            type="button"
            onClick={() => {
              document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[#fff] cursor-pointer"
          >
            Pricing
          </button>
          {isAuthed ? (
            <Link
              href="/brand"
              className="font-archivo rounded-full cursor-pointer bg-white/10 px-5 py-2 text-sm font-semibold text-[#fff]"
            >
              Go to Brands
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="font-archivo rounded-full cursor-pointer bg-white/10 px-5 py-1 text-sm font-semibold text-[#fff]"
              aria-haspopup="dialog"
              aria-controls={modalId}
            >
              Sign In
            </button>
          )}
        </nav>
      </header>

      <div className="relative min-h-screen overflow-hidden text-[#000]">
        <div className="relative z-10 flex min-h-[calc(100vh-76px)] flex-col px-5 pb-6 pt-6 md:px-10 lg:px-10">
          <main className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center">
              <h1 className="font-playfair text-5xl md:text-6xl font-medium tracking-tight leading-none text-[#fff] flex items-center justify-center gap-x-2 md:gap-x-4">
                <span className="opacity-100">Creating</span>
                <div className="relative h-[1.18em] flex items-center overflow-hidden px-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={words[wordIndex]}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[#C68E17] italic whitespace-nowrap"
                    >
                      {words[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h1>
              <p className="font-playfair text-5xl md:text-6xl font-medium tracking-tight italic leading-none text-[#fff] mt-1 md:mt-2">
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
              <p className="font-archivo mt-6 text-xs font-medium text-[#fff]/70">
                Trusted by 100+ brands
              </p>
            </div>
          </main>
        </div>
      </div>

      <Features />
      <Showcase />
      <Pricing />
      <FAQ />

      <footer className="font-archivo flex flex-col gap-10 py-10 px-5 md:px-10 lg:px-20 bg-[#030303] border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="font-archivo flex items-center gap-4 text-white/50">
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="text-white/40 hover:text-white transition-colors cursor-pointer"
              aria-haspopup="dialog"
              aria-controls={termsModalId}
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setIsPrivacyOpen(true)}
              className="text-white/40 hover:text-white transition-colors cursor-pointer"
              aria-haspopup="dialog"
              aria-controls={privacyModalId}
            >
              Privacy
            </button>
          </div>
          <div className="flex items-center gap-6 text-white/40">
            <Link href="https://x.com/SandeepanNandi" aria-label="X" className="text-white/40 hover:text-[#C68E17] transition-colors">
              <XIcon />
            </Link>
            <Link href="https://www.instagram.com/tryore.ai" aria-label="Instagram" className="text-white/40 hover:text-[#C68E17] transition-colors">
              <InstagramIcon />
            </Link>
            <Link href="https://discord.gg/MdKNgxwMHg" aria-label="Discord" className="text-white/40 hover:text-[#C68E17] transition-colors">
              <DiscordIcon />
            </Link>
          </div>
        </div>

        <div className="flex items-start justify-center gap-10 mt-2">
          {/* Brand Logo (Left) */}
          <div className="relative h-34 w-34 shrink-0 mb-0">
            <DotPattern
              width={6}
              height={6}
              cx={2}
              cy={2}
              cr={1.8}
              className="fill-white/90"
              style={{
                maskImage: "url(/icon.png)",
                WebkitMaskImage: "url(/icon.png)",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat"
              }}
            />
          </div>

          {/* Dotted "Ore" Text (Right) - Using Doto font mask */}
          <div className="relative h-44 w-[380px] shrink-0">
            <DotPattern
              width={6}
              height={6}
              cx={2}
              cy={2}
              cr={1.8}
              className="fill-white"
              maskContent={
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="200"
                  fontWeight="900"
                  className="font-doto"
                  style={{ fontVariationSettings: '"ROND" 100, "RNDS" 100' }}
                >
                  Ore
                </text>
              }
            />
          </div>
        </div>
      </footer>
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

function XIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M17.53 3.47h3.02l-6.6 7.54 7.77 9.52H16.3l-4.85-6.09-5.56 6.09H2.87l7.06-7.73L2.5 3.47h5.66l4.38 5.54 5-5.54Zm-1.06 16.4h1.67L7.65 5.47H5.86l10.61 14.4Z"
      />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 71 55" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M60.1 4.7A58.7 58.7 0 0 0 45.5.8c-.4.8-.8 1.8-1.2 2.7a56.5 56.5 0 0 0-17.6 0A25 25 0 0 0 25.5.8 58.5 58.5 0 0 0 11 4.8C1.6 18.4-.2 31.7.6 44.8c5.3 3.9 10.4 6.2 15.5 7.7 1.2-1.7 2.3-3.4 3.2-5.3-1.8-.7-3.6-1.6-5.3-2.7a43 43 0 0 0 3-1.4c10 4.6 20.8 4.6 30.7 0 1 .5 2 1 3 1.4a34 34 0 0 1-5.4 2.7c.9 1.9 2 3.6 3.2 5.3 5-1.5 10.2-3.8 15.5-7.7.9-14.7-2.5-27.8-8.9-40Zm-36.6 32c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Zm23 0c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5m0 2a3 3 0 1 0 3 3 3 3 0 0 0-3-3"
      />
    </svg>
  );
}
