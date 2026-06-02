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
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
    code, 
    isGenerating = false, 
    width = 1280, 
    height = 720,
    duration = 300,
    assets,
    liveProps = {},
    onMetadataLoaded
}) => {
    const GeneratedComponent = useMemo(() => {
        if (!code) return null;
        if (isGenerating) return null;
        console.log("VideoPreview: Received new code. length:", code.length);

        const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
        let cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, '').trim();

        cleanCode = cleanCode.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

        const importMatch = cleanCode.match(/import\s+[\{\*a-zA-Z]/);
        if (importMatch && importMatch.index !== undefined) {
             const slice = cleanCode.substring(importMatch.index);
             if (slice.includes('from') && (slice.includes('"') || slice.includes("'"))) {
                 cleanCode = slice;
             }
        }

        if (assets) {
            if (assets.logoUrl) {
                cleanCode = cleanCode.split('ASSET_LOGO').join(assets.logoUrl);
            }
            if (assets.userImages && assets.userImages.length > 0) {
                assets.userImages.forEach((img, i) => {
                    const token = `ASSET_IMAGE_${i + 1}`;
                    cleanCode = cleanCode.split(token).join(img);
                });
            }
        }

        if (!cleanCode.includes('export default') && cleanCode.includes('function')) {
            const funcMatch = cleanCode.match(/function\s+([a-zA-Z0-9_]+)/);
            if (funcMatch) {
                cleanCode += `\nexport default ${funcMatch[1]};`;
            }
        }

        try {
            const transpiled = transform(cleanCode, {
                transforms: ['typescript', 'jsx', 'imports'],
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
                AbsoluteFill,
                Sequence,
                Img,
                Audio,
                Easing,
                staticFile,
                random,
                interpolateColors,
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
        } catch (err) {
            console.error('Transpilation error:', err);
            console.error('Failing original code:', cleanCode);
            // @ts-ignore
            if (typeof transpiled !== 'undefined') console.error('Failing transpiled code:', transpiled);
            return null;
        }
    }, [code, isGenerating, width, height, duration]);

    useEffect(() => {
        if (GeneratedComponent?.schema && onMetadataLoaded) {
            onMetadataLoaded({ schema: GeneratedComponent.schema, props: GeneratedComponent.props });
        } else if (onMetadataLoaded) {
            onMetadataLoaded(null as any);
        }
    }, [GeneratedComponent, onMetadataLoaded]);

    const Component = GeneratedComponent?.component;

    if (isGenerating || !Component) {
        return (
            <div className="w-full h-full bg-black/5 flex items-center justify-center rounded-xl border border-black/5">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 text-[#C68E17] animate-spin" />
                    <p className="text-xs font-archivo text-black/40 animate-pulse uppercase tracking-widest font-bold">Assembling Scene...</p>
                </div>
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
                inputProps={{ assets, ...liveProps }}
                style={{
                    width: '100%',
                    height: '100%',
                    aspectRatio: `${width}/${height}`,
                }}
                controls
                loop
                errorFallback={({ error }) => (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-red-50 p-6 text-center">
                        <div className="text-red-500 text-6xl font-semibold mb-2">Render Error</div>
                        
                    </div>
                )}
            />
        </div>
    );
};
