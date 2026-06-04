"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Lottie from "lottie-react";
import sparkleData from "../../public/sparkle.json";
import heroData from "../../public/hero.json";
import { 
  ArrowRight, 
  Video, 
  Wand2, 
  Palette, 
  Play, 
  Layers, 
  MousePointer2, 
  Share2,
  CheckCircle
} from "lucide-react";
import { cn } from "../lib/utils";
import { Header } from "../components/header";
import { Footer } from "../components/footer";

export default function LandingPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringLaunch, setIsHoveringLaunch] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-archivo">
      <AnimatePresence>
        {isHoveringLaunch && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="pointer-events-none fixed z-[9999] w-40 h-40 overflow-hidden rotate-180"
            style={{ left: mousePos.x - 45, top: mousePos.y - 35 }}
          >
            <Lottie animationData={sparkleData} loop={true} />
          </motion.div>
        )}
      </AnimatePresence>

      <Header 
        onMouseEnter={() => setIsHoveringLaunch(true)} 
        onMouseLeave={() => setIsHoveringLaunch(false)} 
      />

      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          

          <h1 className="text-4xl md:text-6xl font-playfair font-medium tracking-tight leading-tight">
            After Effects quality, <br /> 
            <span className="text-ore-gold italic">without the curve.</span>
          </h1>

          <p className="text-sm md:text-sm text-black/70 max-w-2xl mx-auto leading-relaxed">
            The studio for people who need professional motion graphics but don't have months to master complex tools. 
            Bring your vision to life with high-end keyframe control and AI-driven precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onMouseEnter={() => setIsHoveringLaunch(true)}
              onMouseLeave={() => setIsHoveringLaunch(false)}
              className="rounded-lg cursor-pointer bg-[#C68E17] px-5 py-2 font-medium text-white hover:bg-[#b07d14] transition-all duration-300 shadow-[0_4px_12px_rgba(198,142,23,0.2)]"
            >
              Launch Studio
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid - Redesigned as 3x2 with mid-borders */}
      <section id="features" className="py-32 bg-[#f9f9f9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-4">
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-3xl md:text-5xl font-playfair font-medium leading-tight"
             >
               Studio Grade Features
             </motion.h2>
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="text-black/70 text-sm max-w-lg mx-auto"
             >
               Everything you need to create cinematic motion graphics in a fraction of the time.
             </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3">
            {[
              { 
                icon: <Layers className="w-6 h-6" />, 
                title: "Infinite Layers", 
                text: "Animate text, logos, and images independently with clean track-based timing." 
              },
              { 
                icon: <MousePointer2 className="w-6 h-6" />, 
                title: "Smart Keyframes", 
                text: "Full control over every property with intuitive, visual easing and path editing." 
              },
              { 
                icon: <Wand2 className="w-6 h-6" />, 
                title: "Motion Presets", 
                text: "Apply cinematic entrance and exit animations with one-click AI-orchestrated presets." 
              },
              { 
                icon: <Share2 className="w-6 h-6" />, 
                title: "Lossless Export", 
                text: "Render as high-quality MP4, optimized for web and social." 
              },
              { 
                icon: <Palette className="w-6 h-6" />, 
                title: "Brand Vault", 
                text: "Instantly import your Ore brand identity including fonts, colors and assets." 
              },
              { 
                icon: <CheckCircle className="w-6 h-6" />, 
                title: "Real-time Preview", 
                text: "See every transition and frame perfectly rendered in our high-performance canvas." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "p-12 transition-colors hover:bg-white",
                  // Horizontal borders for first row
                  i < 3 ? "border-b border-black/[0.05]" : "",
                  // Vertical borders
                  i % 3 !== 2 ? "md:border-r border-black/[0.05]" : ""
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-[#C68E17]/10 flex items-center justify-center text-[#C68E17] mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-black">{feature.title}</h3>
                <p className="text-black/50 leading-relaxed text-sm">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-4 mb-20">
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-3xl md:text-5xl font-playfair font-medium leading-tight text-black"
            >
              Simple, one-time pricing.
            </motion.h2>
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="text-black/70 max-w-lg mx-auto text-sm leading-relaxed"
            >
              Lifetime access to Animation Studio for a single payment. No recurring fees.
            </motion.p>
          </div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="max-w-[420px] mx-auto p-8 rounded-2xl border border-black/[0.08] bg-[#fafafa] relative overflow-hidden flex flex-col transition-all duration-300 hover:border-black/20 group"
          >
             <div className="mb-8 text-left">
               <h3 className="font-playfair text-[24px] font-semibold text-black mb-1">Lifetime Studio</h3>
               <p className="font-archivo text-sm text-black/60 leading-tight">Complete unlimited access forever.</p>
             </div>

             <div className="font-archivo flex items-baseline gap-1 text-5xl font-bold text-black mb-10">
                $19
                <span className="text-sm font-medium text-black/40 ml-1">one-time</span>
             </div>

             <div className="mb-12 flex-grow">
                <ul className="font-archivo space-y-4 text-sm text-black">
                   <li className="flex items-start gap-3">
                      <span className="text-[#1c9c4b] mt-0.5 font-bold">✓</span>
                      <span className="leading-tight">Unlimited 4K Motion exports</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <span className="text-[#1c9c4b] mt-0.5 font-bold">✓</span>
                      <span className="leading-tight">Advanced Timeline controls</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <span className="text-[#1c9c4b] mt-0.5 font-bold">✓</span>
                      <span className="leading-tight">Premium motion presets</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <span className="text-[#1c9c4b] mt-0.5 font-bold">✓</span>
                      <span className="leading-tight">Priority rendering support</span>
                   </li>
                </ul>
             </div>

             <button 
                onMouseEnter={() => setIsHoveringLaunch(true)}
                onMouseLeave={() => setIsHoveringLaunch(false)}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 font-archivo bg-[#C68E17] text-white hover:bg-[#b07d14]"
             >
                Get Lifetime Studio
             </button>
             
             <p className="text-xs text-black/50 font-archivo text-center mt-6">Pay once. Yours forever.</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
