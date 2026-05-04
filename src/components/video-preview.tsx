"use client";

import React, { useMemo } from 'react';
import { Player } from '@remotion/player';
import * as Remotion from 'remotion';
import { transform } from 'sucrase';
import { Video } from 'lucide-react';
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
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
    code, 
    isGenerating = false, 
    width = 1280, 
    height = 720,
    duration = 300,
    assets
}) => {
    const GeneratedComponent = useMemo(() => {
        if (!code) return null;
        if (isGenerating) return null; // Avoid partial AST syntax errors on incomplete streaming code
        console.log("VideoPreview: Received new code. length:", code.length);

        // 1. Clean the code (extract contents between markdown fences if they exist)
        const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
        let cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, '').trim();

        // 2. Extra cleaning: Strip everything before the first REAL import
        // Look for the specific structural pattern: 'import { ... } from 'remotion''
        const importMatch = cleanCode.match(/import\s+[\{\*a-zA-Z]/);
        if (importMatch && importMatch.index !== undefined) {
             const slice = cleanCode.substring(importMatch.index);
             // Ensure it's not a conversational sentence by checking for structural characters
             if (slice.includes('from') && (slice.includes('"') || slice.includes("'"))) {
                 cleanCode = slice;
             }
        }

        // 3. Asset Replacement (Swap tokens for real URLs/Base64)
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

        // 4. Fallback: If AI forgot 'export default' but wrote a function named 'RemotionVideo' or similar
        if (!cleanCode.includes('export default') && cleanCode.includes('function')) {
            const funcMatch = cleanCode.match(/function\s+([a-zA-Z0-9_]+)/);
            if (funcMatch) {
                cleanCode += `\nexport default ${funcMatch[1]};`;
            }
        }

        try {
            // 2. Transpile TSX -> JS
            // 'imports' transform turns imports into require() calls
            const transpiled = transform(cleanCode, {
                transforms: ['typescript', 'jsx', 'imports'],
            }).code;

            // 3. Create a module context
            const exports: { default?: React.ComponentType<any> } = {};
            const module = { exports };
            
            // Mock require function to provide dependencies
            const requireMock = (name: string) => {
                if (name === 'react') return React;
                if (name === 'remotion') {
                    // Inject a slightly more robust version of Remotion hooks if needed
                    return {
                        ...Remotion,
                        useVideoConfig: () => {
                            const config = Remotion.useVideoConfig();
                            // Ensure fps and other critical values have fallbacks
                            return {
                                ...config,
                                fps: config.fps || 30,
                                width: config.width || width,
                                height: config.height || height,
                                durationInFrames: config.durationInFrames || duration
                            };
                        }
                    };
                }
                // Add other remotion packages if needed, e.g., @remotion/shapes
                console.warn(`Module not found: ${name}`);
                return null;
            };

            // 4. Execute the code
            // Wrap in an IIFE-like function to provide require, exports, etc.
            /* eslint-disable no-new-func */
            const factory = new Function('require', 'exports', 'module', 'React', transpiled);
            factory(requireMock, exports, module, React);

            const component = exports.default || module.exports.default || module.exports;
            
            if (typeof component !== 'function') {
                console.error('No default export found in generated code');
                return null;
            }

            return component;
        } catch (err) {
            console.error('Transpilation error:', err);
            console.error('Failing original code:', cleanCode);
            // @ts-ignore
            if (typeof transpiled !== 'undefined') console.error('Failing transpiled code:', transpiled);
            return null;
        }
    }, [code]);

    // Prop duration is used below

    if (!GeneratedComponent) {
        return (
            <div className="relative w-full h-full overflow-hidden rounded-xl border border-[#222] bg-[#0a0a0a]">
                <GridLoadingArea dimension="Landscape (16:9)" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-50">
                    <p className="font-archivo text-sm text-[#888] mt-24">Preparing your video preview...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl border border-[#222]">
            <Player
                component={GeneratedComponent}
                durationInFrames={duration}
                compositionWidth={width}
                compositionHeight={height}
                fps={30}
                style={{
                    width: '100%',
                    height: '100%',
                    aspectRatio: `${width}/${height}`,
                }}
                controls
                loop
            />
        </div>
    );
};
