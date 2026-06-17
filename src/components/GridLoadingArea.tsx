"use client";

import { useEffect, useRef } from "react";

interface GridLoadingAreaProps {
    dimension: string;
    isOverlay?: boolean;
}

export function GridLoadingArea({ dimension, isOverlay = false }: GridLoadingAreaProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Extract aspect ratio from strings like "Portrait (4:5)", "Landscape (16:9)", or bare "4:5"
    const getAspectRatio = (dim: string) => {
        // Try wrapped format first: "Portrait (4:5)"
        const wrappedMatch = dim.match(/\((\d+):(\d+)\)/);
        if (wrappedMatch) {
            return parseInt(wrappedMatch[1]) / parseInt(wrappedMatch[2]);
        }
        // Try bare ratio: "4:5"
        const bareMatch = dim.match(/^(\d+):(\d+)$/);
        if (bareMatch) {
            return parseInt(bareMatch[1]) / parseInt(bareMatch[2]);
        }
        return 1; // Default to square
    };

    const aspectRatio = getAspectRatio(dimension);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resizeCanvas = () => {
            const container = canvas.parentElement;
            if (container) {
                canvas.width = container.clientWidth;
                if (isOverlay) {
                    canvas.height = container.clientHeight;
                } else {
                    canvas.height = container.clientWidth / aspectRatio;
                }
            }
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        const dots: { x: number; y: number; baseOffset: number }[] = [];
        const spacing = 16;
        const rows = Math.ceil(1000 / spacing); // Max rows
        const cols = Math.ceil(1000 / spacing); // Max cols

        // Initialize points
        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                dots.push({
                    x: i * spacing,
                    y: j * spacing,
                    baseOffset: Math.random() * Math.PI * 2
                });
            }
        }

        const render = () => {
            time += 0.05;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const gridSpacing = 20; // Visual spacing in pixels
            const dotSize = 1.2;

            for (let x = gridSpacing / 2; x < canvas.width; x += gridSpacing) {
                for (let y = gridSpacing / 2; y < canvas.height; y += gridSpacing) {
                    // Vertical jitter
                    const jitterTime = time * 0.5 + (x * 0.01) + (y * 0.01);
                    const yOffset = Math.sin(jitterTime) * 2;

                    // Wave pulse effect
                    const dist = Math.sqrt(Math.pow(x - canvas.width / 2, 2) + Math.pow(y - canvas.height / 2, 2));
                    const pulse = Math.sin(time * 1.5 - dist * 0.02) * 0.5 + 0.5;

                    ctx.beginPath();
                    ctx.arc(x, y + yOffset, dotSize + pulse * 0.8, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 0, 0, ${0.1 + pulse * 0.15})`;
                    ctx.fill();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [aspectRatio, isOverlay]);

    return (
        <div className={`w-full flex items-center justify-center overflow-hidden ${isOverlay ? 'absolute inset-0 z-50 bg-[#f4f4f4] rounded-lg' : 'relative break-inside-avoid mb-4 rounded-lg bg-[#f4f4f4]'}`}>
            {/* The canvas container needs to maintain the aspect ratio */}
            <div 
                className={isOverlay ? 'w-full h-full absolute inset-0' : 'w-full'}
                style={isOverlay ? {} : { aspectRatio: `${aspectRatio}` }}
            >
                <canvas 
                    ref={canvasRef} 
                    className="w-full h-full"
                />
            </div>            
        </div>
    );
}
