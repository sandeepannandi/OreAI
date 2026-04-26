"use client";

import React, { useMemo } from 'react';
import { Player } from '@remotion/player';
import * as Remotion from 'remotion';
import { transform } from 'sucrase';
import { Video } from 'lucide-react';

interface VideoPreviewProps {
    code: string;
    isGenerating?: boolean;
    width?: number;
    height?: number;
    duration?: number;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
    code, 
    isGenerating = false, 
    width = 1280, 
    height = 720,
    duration = 300 
}) => {
    const GeneratedComponent = useMemo(() => {
        if (!code) return null;
        if (isGenerating) return null; // Avoid partial AST syntax errors on incomplete streaming code
        console.log("VideoPreview: Received new code. length:", code.length);
// ... (rest of the useMemo logic remains same)

        // 1. Clean the code (extract contents between markdown fences if they exist)
        const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
        let cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, '').trim();

        // If it starts with an explanation but contains an import, strip the explanation
        if (cleanCode.includes('import') && !cleanCode.startsWith('import')) {
            const importIndex = cleanCode.indexOf('import');
            cleanCode = cleanCode.substring(importIndex);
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
                if (name === 'remotion') return Remotion;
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
            <div className="flex flex-col items-center justify-center p-8 text-[#666] h-full w-full bg-[#0a0a0a] rounded-xl border border-[#222]">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#C68E17] mb-4" />
                <p className="font-archivo text-sm">Preparing your video preview...</p>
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
