"use client";
import React, { useRef, useEffect } from "react";

export function DotMatrix() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = canvas.offsetWidth * dpr;
            canvas.height = canvas.offsetHeight * dpr;
            ctx.scale(dpr, dpr);
        };
        window.addEventListener("resize", resize);
        resize();

        const dotsX = 100; 
        const dotsY = 32;
        
        const paths = Array.from({ length: dotsY + 1 }, (_, j) => ({
            row: j,
            progress: Math.random() * 2, 
            progress2: (Math.random() * 2 + 0.6) % 2,
            speed: 0.002 + Math.random() * 0.005,
            speed2: 0.002 + Math.random() * 0.005,
            active: true 
        }));

        let animationId: number;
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
                
                const t1 = path.progress > 1 ? 2 - path.progress : path.progress;
                const easedT1 = t1 < 0.5 ? 4 * t1 * t1 * t1 : 1 - Math.pow(-2 * t1 + 2, 3) / 2;
                const headX1 = easedT1 * dotsX;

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
            animationId = requestAnimationFrame(render);
        };
        render();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full block border-none" />;
}
