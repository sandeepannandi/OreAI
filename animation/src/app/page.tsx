"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Lottie from "lottie-react";
import sparkleData from "../../public/sparkle.json";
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

function DotMatrix() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        
        const resize = () => {
            const container = canvas.parentElement;
            if (!container) return;
            const dpr = window.devicePixelRatio || 1;
            canvas.width = container.clientWidth * dpr;
            canvas.height = container.clientHeight * dpr;
            ctx.scale(dpr, dpr);
        };

        window.addEventListener("resize", resize);
        resize();

        const dotsX = 100; 
        const dotsY = 32; // slightly more rows
        
        // Initialize paths for each "track" (row)
        const paths = Array.from({ length: dotsY + 1 }, (_, j) => ({
            row: j,
            progress: Math.random() * 2, 
            progress2: (Math.random() * 2 + 0.6) % 2, // second playhead per track
            speed: 0.002 + Math.random() * 0.005, // slightly slower as requested before
            speed2: 0.002 + Math.random() * 0.005,
            active: true 
        }));

        const render = () => {
            ctx.fillStyle = "#f9f9f9";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const w = canvas.width / (window.devicePixelRatio || 1);
            const h = canvas.height / (window.devicePixelRatio || 1);
            
            const stepX = w / (dotsX + 1);
            const stepY = h / (dotsY + 1);

            paths.forEach(path => {
                path.progress = (path.progress + path.speed) % 2;
                path.progress2 = (path.progress2 + path.speed2) % 2;
                
                // Playhead 1
                const t1 = path.progress > 1 ? 2 - path.progress : path.progress;
                const easedT1 = t1 < 0.5 ? 4 * t1 * t1 * t1 : 1 - Math.pow(-2 * t1 + 2, 3) / 2;
                const headX1 = easedT1 * dotsX;

                // Playhead 2
                const t2 = path.progress2 > 1 ? 2 - path.progress2 : path.progress2;
                const easedT2 = t2 < 0.5 ? 4 * t2 * t2 * t2 : 1 - Math.pow(-2 * t2 + 2, 3) / 2;
                const headX2 = easedT2 * dotsX;

                for (let i = 1; i <= dotsX; i++) {
                    const x = i * stepX;
                    const y = path.row * stepY;

                    const dist1 = Math.abs(i - headX1);
                    const dist2 = Math.abs(i - headX2);
                    const intensity = Math.max(Math.exp(-dist1 * 0.8), Math.exp(-dist2 * 0.8));

                    let color;
                    if (intensity > 0.1) {
                         const opacity = Math.min(0.9, 0.1 + intensity * 0.9);
                         color = `rgba(198, 142, 23, ${opacity})`;
                    } else {
                         color = `rgba(0, 0, 0, 0.08)`;
                    }

                    ctx.fillStyle = color;
                    ctx.beginPath();
                    const radius = (intensity > 0.5) ? 2.2 : 1.7;
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full block border-none" />;
}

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

      {/* Navigation */}
      <header className="fixed top-0 left-0 z-[500] w-full flex items-center justify-center bg-transparent transition-all duration-300 pointer-events-none">
        <div className="flex items-center justify-between w-full backdrop-blur-lg bg-white/70 px-6 py-4 pointer-events-auto">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <Image 
                src="/icon2.webp" 
                width={28}
                height={28}
                alt="Ore Logo" 
              />
              <div className="flex flex-col">
                <span className="font-archivo text-lg font-medium text-black leading-tight">Animation</span>
                <span className="font-archivo text-[10px] italic text-black/50 leading-tight">by Ore</span>
              </div>
            </a>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black">
            <a href="#features" className="hover:text-black/60 transition-colors duration-300">Features</a>
            <a href="#pricing" className="hover:text-black/60 transition-colors duration-300">Pricing</a>
          </nav>

          <button 
            onMouseEnter={() => setIsHoveringLaunch(true)}
            onMouseLeave={() => setIsHoveringLaunch(false)}
            className="rounded-lg cursor-pointer bg-[#C68E17] text-sm px-5 py-2 font-medium text-white hover:bg-[#b07d14] transition-all duration-300 shadow-[0_4px_12px_rgba(198,142,23,0.2)]"
          >
            Launch Studio
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-playfair font-medium tracking-tight leading-tight"
          >
            After Effects quality, <br /> 
            <span className="text-ore-gold italic">without the curve.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-sm text-black/70 max-w-2xl mx-auto leading-relaxed"
          >
            The studio for people who need professional motion graphics but don't have months to master complex tools. 
            Bring your vision to life with high-end keyframe control and AI-driven precision.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button 
              onMouseEnter={() => setIsHoveringLaunch(true)}
              onMouseLeave={() => setIsHoveringLaunch(false)}
              className="rounded-lg cursor-pointer bg-[#C68E17] px-5 py-2 font-medium text-white hover:bg-[#b07d14] transition-all duration-300 shadow-[0_4px_12px_rgba(198,142,23,0.2)]"
            >
              Launch Studio
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid - Redesigned as 3x2 with mid-borders */}
      <section id="features" className="py-32 bg-[#f9f9f9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-4">
             <h2 className="text-3xl md:text-5xl font-playfair font-medium leading-tight">Studio Grade Features</h2>
             <p className="text-black/70 text-sm max-w-lg mx-auto">Everything you need to create cinematic motion graphics in a fraction of the time.</p>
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
              <div 
                key={i}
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-4 mb-20">
            <h2 className="text-3xl md:text-5xl font-playfair font-medium leading-tight text-black">Simple, one-time pricing.</h2>
            <p className="text-black/70 max-w-lg mx-auto text-sm leading-relaxed">Lifetime access to Animation Studio for a single payment. No recurring fees.</p>
          </div>

          <div className="max-w-[420px] mx-auto p-8 rounded-2xl border border-black/[0.08] bg-[#fafafa] relative overflow-hidden flex flex-col transition-all duration-300 hover:border-black/20 group">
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
          </div>
        </div>
      </section>

      {/* Footer - Replicating Ore style */}
      <footer className="pt-16 bg-[#f9f9f9] border-t border-black/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Image src="/icon2.webp" width={28} height={28} alt="Ore Logo" />
              <div className="flex flex-col">
                <span className="font-archivo text-lg font-medium text-black leading-tight">Animation</span>
                <span className="font-archivo text-[10px] italic text-black/40 leading-tight">by Ore</span>
              </div>
            </div>
            <p className="text-black/60 text-xs font-archivo">© 2026 Ore AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
               <a href="https://x.com/SandeepanNandi" className="text-black/30 hover:text-black transition-colors"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
               <a href="https://instagram.com/itsore.ai" className="text-black/30 hover:text-black transition-colors"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.28.058 1.688.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.058-1.28.072-1.688.072-4.948 0-3.259-.014-3.668-.072-4.948-.197-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg></a>
            </div>
          </div>
          
           <div className="flex flex-row gap-8 text-sm font-medium">
              <a href="#" className="text-black/40 hover:text-black transition-colors font-archivo">Privacy Policy</a>
              <a href="#" className="text-black/40 hover:text-black transition-colors font-archivo">Terms of Service</a>
           </div>
        </div>

        {/* Footer Design: Dynamic Dot Matrix */}
        <div className="w-full h-48 overflow-hidden">
           <DotMatrix />
        </div>
      </footer>
    </div>
  );
}
