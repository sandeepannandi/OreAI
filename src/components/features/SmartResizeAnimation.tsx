"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SmartResizeAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRectRef = useRef<SVGRectElement>(null);
  const borderRectRef = useRef<SVGRectElement>(null);
  const imageFillRef = useRef<SVGRectElement>(null);
  const diag1Ref = useRef<SVGLineElement>(null);
  const diag2Ref = useRef<SVGLineElement>(null);
  const labelReelsRef = useRef<SVGGElement>(null);
  const labelPostRef = useRef<SVGGElement>(null);
  const labelWebRef = useRef<SVGGElement>(null);
  const guidesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      const morphFrame = (width: number, height: number, x: number, y: number, activeLabel: any) => {
        // Morph all frame-related elements in sync
        tl.to([maskRectRef.current, borderRectRef.current, imageFillRef.current], {
          attr: { width, height, x, y },
          duration: 1.4,
          ease: "power4.inOut"
        }, "+=0.6")
        // Animate diagonal lines to match corners
        .to(diag1Ref.current, {
          attr: { x1: x, y1: y, x2: x + width, y2: y + height },
          duration: 1.4,
          ease: "power4.inOut"
        }, "<")
        .to(diag2Ref.current, {
          attr: { x1: x + width, y1: y, x2: x, y2: y + height },
          duration: 1.4,
          ease: "power4.inOut"
        }, "<")
        // Highlight active label - Consistent orange selection
        .to([labelReelsRef.current, labelPostRef.current, labelWebRef.current], {
          opacity: 0.2,
          duration: 0.4
        }, "<")
        .to(activeLabel?.current, {
          opacity: 1,
          duration: 0.4
        }, "<0.2")
        // Animate guides
        .fromTo(guidesRef.current, { opacity: 0 }, { opacity: 0.4, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<0.4")
        // Subtle pulse on border
        .to(borderRectRef.current, {
          strokeOpacity: 0.8,
          strokeWidth: 2,
          duration: 0.2,
          yoyo: true,
          repeat: 1
        }, ">-0.2");
      };

      // Set initial state
      gsap.set([labelPostRef.current, labelWebRef.current], { opacity: 0.2 });
      gsap.set(labelReelsRef.current, { opacity: 1 });

      // Sequences (Square -> Web -> Reels)
      morphFrame(90, 90, 55, 15, labelPostRef);    
      morphFrame(140, 78, 30, 21, labelWebRef);    
      morphFrame(60, 106, 70, 7, labelReelsRef);   

      tl.to({}, { duration: 1.5 });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#030303]">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-bl from-[#C68E17]/5 via-transparent to-transparent opacity-30" />
      
      <svg
        viewBox="0 0 200 150"
        className="w-full h-full relative z-10"
        style={{ filter: "drop-shadow(0 0 20px rgba(0,0,0,0.5))" }}
      >
        <defs>
          <linearGradient id="goldGradResize" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C68E17" />
            <stop offset="100%" stopColor="#8A6210" />
          </linearGradient>
          
          <mask id="frameMaskResize">
            <rect ref={maskRectRef} x="70" y="7" width="60" height="106" rx="4" fill="white" />
          </mask>
        </defs>

        {/* Smart Guides */}
        <g ref={guidesRef} opacity="0">
          <line x1="0" y1="60" x2="200" y2="60" stroke="#C68E17" strokeWidth="0.3" strokeDasharray="4,4" />
          <line x1="100" y1="0" x2="100" y2="150" stroke="#C68E17" strokeWidth="0.3" strokeDasharray="4,4" />
        </g>

        {/* Content - Scaling Technical Placeholder */}
        <g>
          {/* Faded Fill */}
          <rect 
            ref={imageFillRef}
            x="70" y="7" width="60" height="106"
            fill="url(#goldGradResize)" 
            opacity="0.1" 
          />
          
          {/* Diagonal Placeholder Lines */}
          <line 
            ref={diag1Ref}
            x1="70" y1="7" x2="130" y2="113"
            stroke="#C68E17" 
            strokeWidth="0.5" 
            strokeOpacity="0.2" 
          />
          <line 
            ref={diag2Ref}
            x1="130" y1="7" x2="70" y2="113"
            stroke="#C68E17" 
            strokeWidth="0.5" 
            strokeOpacity="0.2" 
          />
          
          {/* Center Point */}
          <circle cx="100" cy="60" r="1.5" fill="#C68E17" opacity="0.4" />
        </g>

        {/* Visible Border Frame */}
        <rect 
          ref={borderRectRef}
          x="70" y="7" width="60" height="106"
          rx="4" 
          fill="none" 
          stroke="#C68E17" 
          strokeWidth="1" 
          strokeOpacity="0.4"
        />

        {/* Labels in a row at the bottom - Updated to 500 weight and orange selection */}
        <g transform="translate(0, 130)" fontSize="7" fontWeight="500" fontFamily="monospace" letterSpacing="1">
          {/* Reels Label */}
          <g ref={labelReelsRef} transform="translate(30, 0)">
            <rect x="0" y="0" width="45" height="12" rx="1" fill="#C68E17" fillOpacity="0.08" stroke="#C68E17" strokeOpacity="0.2" />
            <text x="22.5" y="8" textAnchor="middle" fill="#C68E17">REELS</text>
          </g>
          
          {/* Post Label */}
          <g ref={labelPostRef} transform="translate(80, 0)">
            <rect x="0" y="0" width="40" height="12" rx="1" fill="#C68E17" fillOpacity="0.08" stroke="#C68E17" strokeOpacity="0.2" />
            <text x="20" y="8" textAnchor="middle" fill="#C68E17">POST</text>
          </g>

          {/* Web Label */}
          <g ref={labelWebRef} transform="translate(125, 0)">
            <rect x="0" y="0" width="40" height="12" rx="1" fill="#C68E17" fillOpacity="0.08" stroke="#C68E17" strokeOpacity="0.2" />
            <text x="20" y="8" textAnchor="middle" fill="#C68E17">WEB</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
