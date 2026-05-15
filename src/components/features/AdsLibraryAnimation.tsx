"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function AdsLibraryAnimation() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mainGridRef = useRef<SVGGElement>(null);
  const recreateBtnRef = useRef<SVGGElement>(null);
  const swarmRef = useRef<SVGGElement>(null);
  const cardFocusRef = useRef<SVGGElement>(null);

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      
      const dots = swarmRef.current?.querySelectorAll("circle") || [];
      const cardElements = cardFocusRef.current?.querySelectorAll(".ad-part") || [];
      
      // Initial States
      gsap.set(dots, { scale: 0, opacity: 0, y: 10 });
      gsap.set(recreateBtnRef.current, { opacity: 0, scale: 0.9, y: 5 });
      gsap.set(cardElements, { opacity: 0.1 });
      gsap.set(mainGridRef.current, { opacity: 0 });

      // 1. Cinematic Entrance
      tl.to(mainGridRef.current, { opacity: 1, duration: 1.5, ease: "power2.inOut" })
      
      // 2. High-end UI Scan (Subtle sweep)
      .fromTo(".scan-line", { x: -100 }, { x: 500, duration: 2, ease: "power1.inOut" }, "-=1")

      // 3. Button Focus
      .to(recreateBtnRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(2)"
      }, "-=0.5")

      // 4. THE MASTERPIECE TRANSITION (The "Magic" Click)
      .to(recreateBtnRef.current, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 })
      
      // 5. STIPPLING WAVE (Liquid dot flow)
      .add(() => {
        gsap.to(dots, {
          scale: (i) => gsap.utils.random(0.4, 1.4),
          opacity: (i) => gsap.utils.random(0.2, 0.6),
          y: 0,
          duration: 1.2,
          stagger: {
            each: 0.005,
            from: "start",
            grid: "auto"
          },
          ease: "expo.out"
        });
      }, ">")

      // 6. CONTENT EVOLUTION (Morphing wireframe under dots)
      .to(cardElements, {
        opacity: (i) => [0.8, 1, 0.6, 0.9][i % 4],
        fill: (i) => i % 2 === 0 ? "#C68E17" : "white",
        fillOpacity: (i) => i % 2 === 0 ? 0.6 : 0.1,
        duration: 1.5,
        stagger: 0.05,
        ease: "power2.inOut"
      }, "<0.2")

      // 7. Success Pulse
      .to(cardFocusRef.current, {
        filter: "drop-shadow(0 0 8px rgba(198, 142, 23, 0.3))",
        duration: 0.5,
        yoyo: true,
        repeat: 1
      }, ">-0.5")

      // Hold Final State (The "Masterpiece" View)
      .to({}, { duration: 3 })

      // Loop Out
      .to(containerRef.current, { opacity: 0, duration: 1, ease: "power2.in" });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Generate highly artistic organic dot clusters (stippling)
  const renderArtisticDots = (count: number) => {
    const dots = [];
    for (let i = 0; i < count; i++) {
      // Logic for cluster-based positioning
      const cluster = Math.floor(i / (count / 3)); // 3 main clusters
      const baseX = cluster === 0 ? 40 : cluster === 1 ? 110 : 180;
      const baseY = cluster === 0 ? 30 : cluster === 1 ? 60 : 20;
      
      dots.push(
        <circle 
          key={i}
          cx={baseX + (Math.random() - 0.5) * 80}
          cy={baseY + (Math.random() - 0.5) * 50}
          r={Math.random() * 0.8 + 0.2}
          fill="#C68E17"
        />
      );
    }
    return dots;
  };

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#030303]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,#C68E1708_0%,transparent_60%)]" />
      
      <svg
        viewBox="0 0 400 150"
        className="w-full h-full relative z-10 p-4"
      >
        <defs>
          <linearGradient id="goldGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C68E17" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#8A6210" stopOpacity="0.02" />
          </linearGradient>

          <filter id="softGlow">
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g ref={mainGridRef}>
          {/* Background Masonry Grid (Faded) */}
          <g opacity="0.3">
            <rect x="20" y="20" width="80" height="110" rx="4" fill="url(#goldGlass)" stroke="white" strokeOpacity="0.05" />
            <rect x="290" y="10" width="90" height="60" rx="4" fill="url(#goldGlass)" stroke="white" strokeOpacity="0.05" />
            <rect x="290" y="80" width="90" height="50" rx="4" fill="url(#goldGlass)" stroke="white" strokeOpacity="0.05" />
          </g>

          {/* Central Masterpiece Card */}
          <g ref={cardFocusRef} transform="translate(115, 10)">
            <rect width="160" height="130" rx="8" fill="#0A0A0A" stroke="#C68E17" strokeOpacity="0.15" strokeWidth="0.5" />
            
            {/* Ad Content Wireframe (Artistic) */}
            <g transform="translate(15, 15)">
              <rect width="130" height="55" rx="4" fill="white" fillOpacity="0.05" className="ad-part" />
              {/* Product Shape */}
              <path d="M 90 10 L 120 10 L 120 45 L 90 45 Z" fill="#C68E17" fillOpacity="0.2" className="ad-part" />
              
              {/* Headline & Body Lines */}
              <g transform="translate(0, 70)">
                <rect width="80" height="5" rx="2.5" fill="white" fillOpacity="0.1" className="ad-part" />
                <rect y="12" width="60" height="5" rx="2.5" fill="white" fillOpacity="0.1" className="ad-part" />
                
                {/* CTA Button Wireframe */}
                <rect y="30" width="130" height="12" rx="2" fill="#C68E17" fillOpacity="0.1" className="ad-part" />
              </g>
            </g>

            {/* The Stippling Swarm (Hidden behind glass effect) */}
            <g ref={swarmRef} transform="translate(10, 10)">
               {mounted && renderArtisticDots(120)}
            </g>

            {/* Recreate Button - Centered and High-Impact */}
            <g ref={recreateBtnRef} transform="translate(50, 45)">
               <rect width="60" height="18" rx="9" fill="white" filter="url(#softGlow)" />
               <text x="30" y="12" textAnchor="middle" fill="#030303" fontSize="5.5" fontWeight="500" fontFamily="Inter, sans-serif">Recreate</text>
            </g>
          </g>
        </g>

        {/* Scan Line Detail */}
        <line className="scan-line" y1="0" y2="150" stroke="#C68E17" strokeWidth="0.2" strokeOpacity="0.3" strokeDasharray="2,2" />

        {/* Technical HUD Overlay */}
        <g fontSize="4" fontFamily="monospace" fill="#C68E17" fillOpacity="0.2">
           <text x="350" y="135" textAnchor="end">ESTIMATING_DNA...</text>
           <text x="50" y="135">OPTIMIZING_ROI</text>
        </g>
      </svg>
    </div>
  );
}
