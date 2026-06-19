"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Images, Layout, Video, Zap } from "lucide-react";
import { Suspense, useEffect, useId, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabaseClient } from "../lib/supabaseClient";
import SignInModal from "./signinmodal";
import FAQ from "./faq";
import CTA from "./cta";
import Features from "./features";
import Showcase from "./showcase";
import TeamsSection from "./teams-section";
import Pricing from "./pricing";
import HowItWorks from "./how-it-works";
import PricingModal from "./pricingmodal";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { cn } from "@/lib/utils";

type MotionElement =
  | typeof motion.p
  | typeof motion.span
  | typeof motion.code
  | typeof motion.h1
  | typeof motion.h2
  | typeof motion.h3;

export type BlurShimmerTextProps = {
  /** Element to render as.
   * @defaultValue motion.p */
  as?: MotionElement;
  /** Additional class names. */
  className?: string;
  /** Seconds each text is visible before switching.
   * @defaultValue 2 */
  interval?: number;
  /** Blur radius in pixels at the peak of the shimmer effect.
   * @defaultValue 6 */
  blur?: number;
  /** Motion transition for the blur sweep. */
  transition?: any;
  /** Motion variants for each character. Overrides the blur prop. */
  variants?: any;
  /** List of phrases to loop through. */
  texts: string[];
};

export function BlurShimmerText({
  as = motion.p,
  className,
  interval = 2,
  blur = 6,
  transition = { duration: 0.5 },
  variants,
  texts,
}: BlurShimmerTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const Component = as as typeof motion.p;

  const resolvedVariants = variants ?? {
    initial: { filter: `blur(${blur}px)`, opacity: 0 },
    animate: { filter: "blur(0px)", opacity: 1 },
    exit: { filter: `blur(${blur}px)`, opacity: 0 },
  };

  useEffect(() => {
    if (!texts || texts.length === 0) return;

    const timeout = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, interval * 1000);

    return () => clearInterval(timeout);
  }, [texts, interval]);

  if (!texts || texts.length === 0) return null;

  const duration = (transition.duration as number) || 0.6;

  return (
    <div className={cn("relative inline-block", className)}>
      <AnimatePresence mode="wait">
        <Component
          key={currentIndex}
          className="block whitespace-nowrap"
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {texts[currentIndex].split("").map((char, i) => {
            const staggerDelay = (i * duration) / texts[currentIndex].length;

            return (
              <motion.span
                key={i}
                variants={resolvedVariants}
                transition={{
                  ...transition,
                  delay: staggerDelay,
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            );
          })}
        </Component>
      </AnimatePresence>
    </div>
  );
}

const words = ["Product Shots", "Website Content", "Brand Assets", "Social Posts", "Meta Ads", "Animations", "Brand Videos", "Merchandise", "Brand Identity"];

const heroImages = [
  "/uploads/hero1.webp",
  "/uploads/hero2.webp",
  "/uploads/hero4.webp",
  "/uploads/hero6.webp",
  "/uploads/hero7.webp",
  "/uploads/hero8.webp",
];

function HeroImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-full aspect-[16/9] overflow-hidden rounded-md relative">
      <Image
        src={heroImages[currentIndex]}
        fill
        className="object-cover"
        alt={`Hero showcase ${currentIndex + 1}`}
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
      />
    </div>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialSignInOpen = searchParams?.get("signin") === "1";

  const [isModalOpen, setIsModalOpen] = useState(initialSignInOpen);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const modalId = useId();
  const [placeholder, setPlaceholder] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // If Supabase sends the auth code to the root page instead of /auth/callback,
  // forward it to the callback route so server-side user mirroring and redirect logic run.
  useEffect(() => {
    const code = searchParams?.get("code");
    if (code) {
      router.replace(`/auth/callback?code=${code}&next=${encodeURIComponent("/brand")}`);
    }
  }, [searchParams, router]);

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
      const { data: { user } } = await supabaseClient.auth.getUser();
      if (!active) return;
      setIsAuthed(!!user);
      if (user) {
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
    <div className="flex flex-col bg-white relative overflow-x-clip">
      {/* Background Elements relocated to sit behind sticky header */}
      <div className="hero-illustration absolute inset-0 z-0 h-[100vh] pointer-events-none hidden md:block" />
      <div className="absolute inset-0 z-0 h-[100vh] bg-white pointer-events-none hidden md:block" />

      <Navbar 
        isAuthed={isAuthed} 
        isResourcesOpen={isResourcesOpen} 
        setIsResourcesOpen={setIsResourcesOpen} 
        onSignInClick={() => setIsModalOpen(true)}
      />

      <div className="relative min-h-screen overflow-x-clip text-[#000] pt-[140px]">
        <div className="relative z-10 flex min-h-[calc(100vh-76px)] flex-col px-5 pb-20 pt-6 md:px-10 lg:px-10">
          <main className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center">
              <h1 className="font-playfair text-5xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight md:leading-none text-[#000] flex flex-col md:flex-row items-center justify-center md:gap-x-4">
                <span className="opacity-100">Creating</span>
                <BlurShimmerText
                  texts={words}
                  as={motion.span}
                  className="text-[#C68E17] md:whitespace-nowrap"
                  interval={3}
                  transition={{ duration: 0.4 }}
                  blur={4}
                />
              </h1>
              <p className="font-playfair text-5xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-[#000] mt-1 md:mt-2">
                made effortless
              </p>
            </div>

            <p className="font-archivo mt-5 max-w-[400px] text-sm leading-relaxed text-black/70 md:text-[16px]">
              The AI agent that mines your website for style and constructs a living brand system and assets in seconds.
            </p>

            <div className="mt-8 w-full max-w-[540px] p-2 bg-black/[0.02] rounded-2xl border border-black/5">
              <div className="flex items-center gap-3 rounded-xl border border-black/10 bg-white/95 px-2 py-2 backdrop-blur-lg">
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
                    const { data: { user } } = await supabaseClient.auth.getUser();
                    if (!user) {
                      setIsModalOpen(true);
                    } else {
                      router.push(`/brand?extractUrl=${encodeURIComponent(value)}`);
                    }
                  }}
                >
                  <ArrowIcon />
                </button>
              </div>
              
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 w-full">
                <p className="font-archivo text-sm font-normal text-black/70">
                  Ore is the Brand OS for your Business
                </p>
                <HeroImageSlider />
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

      <div className="relative z-10">
        <Footer />
      </div>
      {/* Modals */}
      <SignInModal id={modalId} open={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <PricingModal id={"pricing-modal"} open={false} onClose={() => { }} />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex h-screen bg-white items-center justify-center">
        <div className="animate-pulse">
          <Image src="/icon2.webp" alt="Ore Loader" width={50} height={50} />
        </div>
      </div>
    }>
      <HomeContent />
    </Suspense>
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

