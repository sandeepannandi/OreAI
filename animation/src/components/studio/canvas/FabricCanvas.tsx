"use client";

import React, { useEffect, useRef, useState } from "react";
// @ts-ignore - fabric v5 types not fully compatible
import { fabric } from "fabric";
import { useStudioStore, StudioState } from "../../../lib/store/useStudioStore";

export function FabricCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const setCanvas = useStudioStore((state: StudioState) => state.setCanvas);
  const backgroundColor = useStudioStore((state: StudioState) => state.backgroundColor);

  // Sync background color with store
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (canvas) {
      canvas.setBackgroundColor(
        backgroundColor === "transparent" ? "" : backgroundColor, 
        () => canvas.renderAll()
      );
    }
  }, [backgroundColor]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Initialize fabric canvas
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      backgroundColor: backgroundColor === "transparent" ? "" : backgroundColor,
      preserveObjectStacking: true,
      selection: true,
    });

    fabricCanvasRef.current = canvas;
    setCanvas(canvas);

    // Initial resize - slight timeout to ensure container is fully painted
    const timeout = setTimeout(() => {
      handleResize();
    }, 10);

    // Listen for window resize
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", handleResize);
      canvas.dispose();
      fabricCanvasRef.current = null;
      setCanvas(null);
    };
  }, []);

  const handleResize = () => {
    if (!fabricCanvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = fabricCanvasRef.current;

    // Aspect ratio 16:9 with generous padding for future UI expansion
    const ratio = 16 / 9;
    const padding = 300; // Large padding to make room for left/bottom panels later
    
    let targetWidth = container.clientWidth - padding;
    let targetHeight = targetWidth / ratio;

    if (targetHeight > container.clientHeight - padding) {
      targetHeight = container.clientHeight - padding;
      targetWidth = targetHeight * ratio;
    }

    canvas.setDimensions({
      width: targetWidth,
      height: targetHeight,
    });

    canvas.renderAll();
  };

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex items-center justify-center p-8"
    >
      <div className="relative border-1 border-black/10 shadow-lg rounded-2xl overflow-hidden ring-1 ring-black/5">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
