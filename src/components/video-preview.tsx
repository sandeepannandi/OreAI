"use client";

import React, { useMemo, useState, useEffect } from 'react';
import { Player } from '@remotion/player';
import * as Remotion from 'remotion';
import { 
    AbsoluteFill, Sequence, Img, Audio, Video as RemotionVideo,
    useCurrentFrame, useVideoConfig, 
    spring, interpolate, Easing, staticFile, 
    continueRender, delayRender, random,
    interpolateColors, measureSpring
} from 'remotion';
import { transform } from 'sucrase';
import * as LucideIcons from 'lucide-react';
import { Loader2, AlertCircle } from 'lucide-react';
import { GridLoadingArea } from './GridLoadingArea';

interface VideoPreviewProps {
    code: string;
    isGenerating?: boolean;
    width?: number;
    height?: number;
    duration?: number;
    assets?: {
        logoUrl?: string;
        userImages?: string[];
    };
    liveProps?: Record<string, any>;
    onMetadataLoaded?: (metadata: { schema: any; props: any }) => void;
    onError?: (error: string) => void;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
    code, 
    isGenerating = false, 
    width = 1280, 
    height = 720,
    duration = 300,
    assets,
    liveProps = {},
    onMetadataLoaded,
    onError
}) => {
    const GeneratedComponent = useMemo(() => {
        let cleanCode = "";
        try {
            if (!code) return null;
            if (isGenerating) return null;
            console.log("VideoPreview: Received new code. length:", code.length);

            const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
            cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, '').trim();

        cleanCode = cleanCode.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

        const importMatch = cleanCode.match(/import\s+[\{\*a-zA-Z]/);
        if (importMatch && importMatch.index !== undefined) {
             const slice = cleanCode.substring(importMatch.index);
             if (slice.includes('from') && (slice.includes('"') || slice.includes("'"))) {
                 cleanCode = slice;
             }
        }

        // --- NEW: Strip leading language markers like "jsx" or "tsx" ---
        cleanCode = cleanCode.replace(/^(jsx|react|typescript|tsx|javascript|js|javascript|typescript)\s*\n/i, '').trim();

        const TRANSPARENT_PIXEL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
        
        // --- SURGICAL FIXER ---
        // 1. Fix raw URL in curly braces hallucination (src={https://...} -> src="https://...")
        cleanCode = cleanCode.replace(/src=\{\s*(https?:\/\/[^ }]+)\s*\}/g, 'src="$1"');
        // 2. Strip impossible URL-based imports (common 70b hallucination)
        cleanCode = cleanCode.replace(/import\s+\{\s*https?:\/\/[^ }]+\s*\}\s*from\s*['"][^'"]+['"];?/g, '');
        // 3. Fix malformed lucide imports
        cleanCode = cleanCode.replace(/from\s*['"]lucide(\.es|-react)?['"]/g, "from 'lucide-react'");
        // 4. Convert <Text> to <div>
        cleanCode = cleanCode.replace(/<Text(.*?)>([\s\S]*?)<\/Text>/g, '<div$1>$2</div>');
        // 5. Fix missing fragments for siblings in return
        cleanCode = cleanCode.replace(/return\s*\(\s*(<Sequence[\s\S]*?<Sequence[\s\S]*?)\s*\);/g, (match, p1) => {
            if (!p1.trim().startsWith('<>')) return `return (<>${p1}</>);`;
            return match;
        });
        // 6. Fix non-existent lucide dots
        cleanCode = cleanCode.replace(/<lucide\.([a-zA-Z0-9]+)\s*\/?>/g, '<$1 />');
        // 6. Fix the common translateY hallucination
        cleanCode = cleanCode.replace(/translateY\(([^)]*)\}/g, 'translateY($1)');
        
        // Always replace tokens with a valid string (actual URL or fallback)
        cleanCode = cleanCode.split('ASSET_LOGO').join(assets?.logoUrl || TRANSPARENT_PIXEL);
        
        for (let i = 0; i < 5; i++) {
            const token = `ASSET_IMAGE_${i + 1}`;
            const imgUrl = assets?.userImages?.[i] || TRANSPARENT_PIXEL;
            cleanCode = cleanCode.split(token).join(imgUrl);
        }

        if (!cleanCode.includes('export default') && cleanCode.includes('function')) {
            const funcMatch = cleanCode.match(/function\s+([a-zA-Z0-9_]+)/);
            if (funcMatch) {
                cleanCode += `\nexport default ${funcMatch[1]};`;
            }
        }


        const transpiled = transform(cleanCode, {
                transforms: ['typescript', 'jsx', 'imports'],
                jsxRuntime: 'classic',
            }).code;

            const exports: { default?: React.ComponentType<any>; schema?: any; props?: any } = {};
            const module = { exports };
            
            // Build explicit remotion module with every function directly referenced
            const remotionMod: Record<string, any> = {
                ...Remotion,
                AbsoluteFill, Sequence, Img, Audio, Video: RemotionVideo,
                useCurrentFrame, useVideoConfig: () => {
                    const config = useVideoConfig();
                    return { ...config, fps: config.fps || 30, width: config.width || width, height: config.height || height, durationInFrames: config.durationInFrames || duration };
                },
                spring, interpolate, Easing, staticFile, 
                continueRender, delayRender, random,
                interpolateColors, measureSpring,
                default: Remotion,
                __esModule: true,
            };

            // Proxy catches any missing named export and returns a silent dummy
            const proxyHandler = {
                get: (target: any, prop: string) => {
                    if (prop === '__esModule') return true;
                    if (prop in target) return target[prop];
                    if (typeof prop === 'string' && /^[A-Z]/.test(prop)) {
                        const Dummy = () => null;
                        // @ts-ignore
                        Dummy.displayName = `Missing_${prop}`;
                        return Dummy;
                    }
                    return undefined;
                }
            };

            const requireMock = (name: string) => {
                if (name === 'remotion') return new Proxy(remotionMod, proxyHandler);
                if (name === 'react') return new Proxy({ ...React, default: React, __esModule: true }, proxyHandler);
                if (name === 'lucide-react') return new Proxy({ ...LucideIcons, default: LucideIcons, __esModule: true }, proxyHandler);
                try {
                    if (name === 'framer-motion') return new Proxy({ ...require('framer-motion'), __esModule: true }, proxyHandler);
                    if (name === '@remotion/shapes') return new Proxy({ ...require('@remotion/shapes'), __esModule: true }, proxyHandler);
                    if (name === '@remotion/lottie') return new Proxy({ ...require('@remotion/lottie'), __esModule: true }, proxyHandler);
                    if (name === 'gsap') return new Proxy({ ...require('gsap'), default: require('gsap').default, __esModule: true }, proxyHandler);
                } catch (e) { /* library not installed, fall through */ }
                // Unknown module — return safe proxy
                console.warn(`Module not found: ${name}`);
                return new Proxy({ default: {}, __esModule: true }, proxyHandler);
            };

            // Inject commonly used Remotion functions into the scope so they are available even if not imported correctly
            const scopeParams = {
                require: requireMock,
                exports,
                module,
                React,
                interpolate,
                spring,
                useCurrentFrame,
                useVideoConfig: remotionMod.useVideoConfig,
                getInputProps: remotionMod.getInputProps,
                AbsoluteFill,
                Sequence,
                Img,
                Audio,
                Easing,
                staticFile,
                random,
                Fragment: React.Fragment,
                // React Hooks (direct access for AI convenience)
                useState: React.useState,
                useEffect: React.useEffect,
                useRef: React.useRef,
                useMemo: React.useMemo,
                useCallback: React.useCallback,
                // Hallucination Fallbacks
                ref: React.useRef,
                setRefValue: (refObj: any, val: any) => { if (refObj) refObj.current = val; },
                useCurrentTime: (cb: any) => { 
                    const f = useCurrentFrame();
                    if (cb) cb(f / 30); // Approximate time
                },
                // Safety net for jsx runtime
                jsx: React.createElement,
                jsxs: React.createElement,
                measureSpring
            };

            const factory = new Function(...Object.keys(scopeParams), transpiled);
            factory(...Object.values(scopeParams));

            const component = exports.default || module.exports.default || module.exports;
            
            if (typeof component !== 'function') {
                console.error('No default export found in generated code');
                return null;
            }

            // Extract metadata if available
            const schema = exports.schema || module.exports.schema;
            const initialProps = exports.props || module.exports.props;
            
            console.log("VideoPreview: Metadata Extracted:", { hasSchema: !!schema, hasProps: !!initialProps });

            return { component, schema, props: initialProps };
        } catch (err: any) {
            console.error('Transpilation error:', err);
            console.error('Failing original code:', cleanCode);
            // Notify parent of error
            if (onError) {
                // Use setTimeout to avoid triggering state update during render
                setTimeout(() => onError(err.message || "Failed to parse video code"), 0);
            }
            return null;
        }
    }, [code, isGenerating, width, height, duration, onError]);

    useEffect(() => {
        if (GeneratedComponent?.schema && onMetadataLoaded) {
            onMetadataLoaded({ schema: GeneratedComponent.schema, props: GeneratedComponent.props });
        } else if (onMetadataLoaded) {
            onMetadataLoaded(null as any);
        }
    }, [GeneratedComponent, onMetadataLoaded]);

    const Component = GeneratedComponent?.component;

    if (isGenerating || !Component) {
        // Construct a dimension string from width/height if possible to keep GridLoadingArea happy
        const dimStr = width > height ? "Landscape (16:9)" : width < height ? "Portrait (9:16)" : "Square (1:1)";
        
        return (
            <div className="w-full h-full relative rounded-xl overflow-hidden">
                <GridLoadingArea dimension={dimStr} isOverlay={true} />
            </div>
        );
    }

    return (
        <div className="w-full h-full flex items-center justify-center bg-black/5 rounded-xl overflow-hidden shadow-sm">
            <Player
                component={Component as any}
                durationInFrames={duration}
                compositionWidth={width}
                compositionHeight={height}
                fps={30}
                inputProps={{ 
                    assets: {
                        logoUrl: assets?.logoUrl || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
                        userImages: [
                            ...(assets?.userImages || []),
                            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
                            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
                            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                        ]
                    }, 
                    ...liveProps 
                }}
                style={{
                    width: '100%',
                    height: '100%',
                    aspectRatio: `${width}/${height}`,
                }}
                controls
                loop
                errorFallback={({ error }) => {
                    // Trigger error callback for runtime crashes
                    React.useEffect(() => {
                        console.error("Player runtime error detected:", error);
                        onError?.(error.message || "Video rendering error");
                    }, [error]);
                    
                    return (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-red-50 p-6 text-center">
                            <div className="text-red-500 text-lg font-semibold mb-2">Video Rendering Failed</div>
                            <p className="text-xs text-black/50">Your credits are being refunded automatically.</p>
                        </div>
                    );
                }}
            />
        </div>
    );
};
