"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function EditImageAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<SVGCircleElement>(null);
  const lensBorderRef = useRef<SVGGElement>(null);
  const textRef = useRef<SVGGElement>(null);
  const scanLineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    // Ensure GSAP works correctly with SSR and React 18
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      const moveLens = (cx: number, cy: number, duration: number, ease: string) => {
        // Use a slight delay or explicit start to ensure it plays on mount
        tl.to(lensRef.current, {
          attr: { cx, cy },
          duration,
          ease,
        })
        .to(lensBorderRef.current, {
          x: cx - 100,
          y: cy - 100,
          duration,
          ease,
        }, "<");
      };

      // Set initial state explicitly
      gsap.set(lensRef.current, { attr: { cx: 50, cy: 45 } });
      gsap.set(lensBorderRef.current, { x: -50, y: -55 });

      // Build timeline
      moveLens(150, 45, 4, "sine.inOut");
      moveLens(60, 90, 3.5, "sine.inOut");
      moveLens(140, 115, 3, "sine.inOut");
      moveLens(50, 45, 4, "sine.inOut");

      // Floating UI Animations
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 5 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );

      gsap.to(lensBorderRef.current, {
        scale: 1.03,
        transformOrigin: "center center",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#030303]">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#C68E17]/10 via-transparent to-transparent opacity-30" />
      
      <svg
        viewBox="0 0 200 150"
        className="w-full h-full relative z-10"
        style={{ filter: "drop-shadow(0 0 20px rgba(0,0,0,0.5))" }}
      >
        <defs>
          {/* Mask for the Lens - Unique ID */}
          <mask id="precisionLensMask">
            <circle ref={lensRef} cx="100" cy="100" r="45" fill="white" />
          </mask>

          {/* Gradients */}
          <linearGradient id="precisionLensGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C68E17" />
            <stop offset="100%" stopColor="#8A6210" />
          </linearGradient>

          {/* Scanline Gradient */}
          <linearGradient id="precisionScanGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C68E17" stopOpacity="0" />
            <stop offset="50%" stopColor="#C68E17" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C68E17" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. The "Before" State (Blurred/Dark Wireframe) */}
        <g opacity="0.1" filter="blur(1px)">
          <rect x="40" y="20" width="120" height="110" rx="6" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2,2" />
        </g>

        {/* 2. The "After" State (Revealed by Lens) */}
        <g mask="url(#precisionLensMask)">
          <rect x="40" y="20" width="120" height="110" rx="6" fill="#111" stroke="#C68E17" strokeWidth="0.5" />
          
          {/* Technical Detail Lines */}
          <g opacity="0.4">
             <line x1="50" y1="50" x2="150" y2="50" stroke="#C68E17" strokeWidth="0.5" />
             <line x1="50" y1="60" x2="130" y2="60" stroke="#C68E17" strokeWidth="0.5" />
             <line x1="50" y1="70" x2="110" y2="70" stroke="#C68E17" strokeWidth="0.5" />
             <line x1="50" y1="95" x2="150" y2="95" stroke="#C68E17" strokeWidth="0.5" />
             <line x1="50" y1="103" x2="130" y2="103" stroke="#C68E17" strokeWidth="0.5" />
             <line x1="50" y1="111" x2="140" y2="111" stroke="#C68E17" strokeWidth="0.5" />
          </g>

          {/* High-frequency "Nodes" */}
          <circle cx="55" cy="30" r="1.2" fill="#C68E17" />
          <circle cx="145" cy="30" r="1.2" fill="#C68E17" />
          <circle cx="55" cy="120" r="1.2" fill="#C68E17" />
          <circle cx="145" cy="120" r="1.2" fill="#C68E17" />
        </g>

        {/* 3. The Lens UI Elements */}
        <g ref={lensBorderRef}>
          {/* Scanning Line inside lens */}
          <line ref={scanLineRef} x1="50" y1="100" x2="150" y2="100" stroke="url(#precisionScanGrad)" strokeWidth="3" />
        </g>

        {/* Floating Labels */}
        <g ref={textRef}>
            {/* Precision Mode Label */}
            <g transform="translate(8, 8)">
              <rect width="65" height="14" rx="2" fill="#C68E17" fillOpacity="0.08" stroke="#C68E17" strokeOpacity="0.2" />
              <text x="32.5" y="9.5" textAnchor="middle" fill="#C68E17" fontSize="5" fontWeight="500" fontFamily="monospace" letterSpacing="0.8">PRECISION MODE</text>
              <path d="M 0 4 L 0 0 L 4 0" fill="none" stroke="#C68E17" strokeWidth="0.6" />
            </g>
            
            {/* AI Reconstruction Label */}
            <g transform="translate(127, 128)">
              <rect width="65" height="14" rx="2" fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.1" />
              <text x="32.5" y="9.5" textAnchor="middle" fill="white" fillOpacity="0.5" fontSize="5" fontWeight="500" fontFamily="monospace" letterSpacing="0.8">AI RECONSTRUCTION</text>
              <path d="M 61 14 L 65 14 L 65 10" fill="none" stroke="white" strokeWidth="0.6" strokeOpacity="0.3" />
            </g>
        </g>
      </svg>
    </div>
  );
}
