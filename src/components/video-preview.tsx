"use client";

import React, { useMemo, useState, useEffect } from 'react';
import * as ReactDOM from 'react-dom/client';
import * as Remotion from 'remotion';
import * as RemotionPlayer from '@remotion/player';
import * as LucideIcons from 'lucide-react';
import * as FramerMotion from 'framer-motion';
import { gsap as GSAP } from 'gsap';
import { z as Zod } from 'zod';
import { Loader2, AlertCircle } from 'lucide-react';
import { GridLoadingArea } from './GridLoadingArea';
import { compileCode } from '../lib/compiler';
import { SandboxFrame } from './sandbox/SandboxFrame';

// Export globals for the Sandbox iframe to consume
if (typeof window !== 'undefined') {
    (window as any).React = React;
    (window as any).ReactDOM = ReactDOM;
    (window as any).Remotion = Remotion;
    (window as any).RemotionPlayer = RemotionPlayer;
    (window as any).LucideIcons = LucideIcons;
    (window as any).FramerMotion = FramerMotion;
    (window as any).GSAP = GSAP;
    (window as any).Zod = Zod;
}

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
    id?: string;
    onMetadataLoaded?: (metadata: { schema: any; props: any }) => void;
    onError?: (error: string, videoId?: string) => void;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
    code, 
    isGenerating = false, 
    width = 1280, 
    height = 720,
    duration = 300,
    assets,
    liveProps = {},
    id,
    onMetadataLoaded,
    onError
}) => {
    const [compiledCode, setCompiledCode] = useState<string | null>(null);
    const [metadata, setMetadata] = useState<{ schema?: any; props?: any } | null>(null);
    const [isCompiling, setIsCompiling] = useState(false);
    const [lastProcessedCode, setLastProcessedCode] = useState("");

    useEffect(() => {
        const compile = async () => {
            if (!code || isGenerating) return;
            if (code === lastProcessedCode) return;
            
            setIsCompiling(true);
            try {
                // Pre-process code to handle AI artifacts (```tsx etc)
                let cleanCode = "";
                const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
                cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, '').trim();
                cleanCode = cleanCode.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

                // --- COMPREHENSIVE SAFETY FIXERS ---
                // 1. Fix raw URL in curly braces hallucination
                cleanCode = cleanCode.replace(/src=\{\s*(https?:\/\/[^ }]+)\s*\}/g, 'src="$1"');
                
                // 2. Fix malformed lucide imports
                cleanCode = cleanCode.replace(/from\s*['"]lucide(\.es|-react)?['"]/g, "from 'lucide-react'");
                
                // 3. Namespace Transformer (Immunity to missing named exports)
                // Converts: import { A, B } from 'lib' -> import * as __LIB from 'lib'; const { A, B } = __LIB;
                cleanCode = cleanCode.replace(/import\s+\{\s*([^}]+)\s*\}\s*from\s*['"]([^'"]+)['"];?/g, (match, imports, lib) => {
                    const namespace = `__${lib.replace(/[^a-zA-Z0-9]/g, '_')}_${Math.random().toString(36).slice(2, 7)}`;
                    return `import * as ${namespace} from '${lib}'; const { ${imports} } = ${namespace};`;
                });

                // 4. Ensure default export exists
                if (!cleanCode.includes('export default') && cleanCode.includes('function')) {
                    const funcMatch = cleanCode.match(/function\s+([a-zA-Z0-9_]+)/);
                    if (funcMatch) cleanCode += `\nexport default ${funcMatch[1]};`;
                }
                // ------------------------------------

                // Inject asset URLs
                const TRANSPARENT_PIXEL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
                cleanCode = cleanCode.split('ASSET_LOGO').join(assets?.logoUrl || TRANSPARENT_PIXEL);
                for (let i = 0; i < 5; i++) {
                    const token = `ASSET_IMAGE_${i + 1}`;
                    const imgUrl = assets?.userImages?.[i] || TRANSPARENT_PIXEL;
                    cleanCode = cleanCode.split(token).join(imgUrl);
                }

                // Extract basic metadata (schema/props) using a quick regex check before full compile
                const schemaMatch = cleanCode.match(/export const schema[^=]*=\s*(\{[\s\S]+?\n\});?(?=\s*(?:\n|const|function|export|type|interface|$))/);
                const propsMatch = cleanCode.match(/export const (?:defaultProps|props)[^=]*=\s*(\{[\s\S]+?\n\});?(?=\s*(?:\n|const|function|export|type|interface|$))/);
                
                let extractedSchema = null;
                let extractedProps = null;
                try {
                    if (schemaMatch) extractedSchema = new Function(`return ${schemaMatch[1]}`)();
                    if (propsMatch) extractedProps = new Function(`return ${propsMatch[1]}`)();
                    console.log("VideoPreview: Extracted props:", extractedProps ? "Success" : "None");
                } catch(e) { 
                    console.warn("VideoPreview: Metadata parse failed", e);
                }

                console.log("VideoPreview: Compiling with esbuild...");
                const compiled = await compileCode(cleanCode);
                
                setCompiledCode(compiled);
                setMetadata({ schema: extractedSchema, props: extractedProps });
                setLastProcessedCode(code);
            } catch (err: any) {
                console.error("Compilation failed:", err);
                onError?.(err.message || "Failed to compile video code");
            } finally {
                setIsCompiling(false);
            }
        };

        const timer = setTimeout(compile, 500);
        return () => clearTimeout(timer);
    }, [code, isGenerating, assets, onError, lastProcessedCode]);

    // RESTORED: Tell the dashboard the metadata is ready
    useEffect(() => {
        if (metadata && onMetadataLoaded) {
            onMetadataLoaded(metadata as any);
        }
    }, [metadata, onMetadataLoaded]);

    if (isGenerating || isCompiling || !compiledCode) {
        const dimStr = width > height ? "Landscape (16:9)" : width < height ? "Portrait (9:16)" : "Square (1:1)";
        return (
            <div className="w-full h-full relative rounded-xl overflow-hidden">
                <GridLoadingArea dimension={dimStr} isOverlay={true} />
            </div>
        );
    }

    return (
        <div className="w-full h-full flex items-center justify-center bg-black/5 rounded-xl shadow-sm">
            <SandboxFrame 
                compiledCode={compiledCode}
                width={width}
                height={height}
                duration={duration}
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
                    ...(metadata?.props || {}),
                    ...liveProps 
                }}
                onError={(err) => onError?.(err, id)}
            />
        </div>
    );
};

