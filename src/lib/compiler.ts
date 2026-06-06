import * as esbuild from 'esbuild-wasm';

let initializationPromise: Promise<void> | null = null;

export const initializeEsbuild = async () => {
    if (initializationPromise) return initializationPromise;

    initializationPromise = esbuild.initialize({
        wasmURL: '/esbuild.wasm',
        worker: true,
    });

    return initializationPromise;
};

export const compileCode = async (code: string): Promise<string> => {
    await initializeEsbuild();

    const result = await esbuild.build({
        bundle: true,
        write: false,
        minify: false,
        format: 'iife',
        jsx: 'transform',
        jsxFactory: 'React.createElement',
        jsxFragment: 'React.Fragment',
        globalName: 'VideoComponent',
        target: 'es2020',
        loader: {
            '.js': 'jsx',
            '.tsx': 'tsx',
            '.ts': 'ts',
        },
        plugins: [{
            name: 'internal-resolver',
            setup(build) {
                // Intercept all module imports
                build.onResolve({ filter: /.*/ }, args => {
                    if (args.path === 'remotion' || 
                        args.path === 'react' || 
                        args.path === 'react/jsx-runtime' ||
                        args.path === 'lucide-react' ||
                        args.path === 'framer-motion' ||
                        args.path === 'gsap' ||
                        args.path === 'zod' ||
                        args.path.startsWith('@remotion/google-fonts/') ||
                        args.path === '@remotion/shapes' ||
                        args.path === '@remotion/lottie' ||
                        args.path === '@remotion/player') {
                        return { path: args.path, namespace: 'internal' };
                    }
                    return null;
                });

                // Provide mock modules that point to global window objects
                build.onLoad({ filter: /.*/, namespace: 'internal' }, args => {
                    let contents = '';
                    switch (args.path) {
                        case 'react':
                            contents = 'export default window.React; export const { useState, useEffect, useRef, useMemo, useCallback, Fragment, createContext, useContext } = window.React;';
                            break;
                        case 'react/jsx-runtime':
                            contents = `
                                const R = window.React;
                                export const jsx = R.createElement;
                                export const jsxs = R.createElement;
                                export const _jsx = R.createElement;
                                export const _jsxs = R.createElement;
                                export const Fragment = R.Fragment;
                                export default { jsx, jsxs, _jsx, _jsxs, Fragment };
                            `;
                            break;
                        case 'remotion':
                            contents = 'export default window.Remotion; export const { AbsoluteFill, Sequence, Img, Audio, Video, useCurrentFrame, useVideoConfig, spring, interpolate, Easing, staticFile, continueRender, delayRender, random, interpolateColors, measureSpring, getInputProps } = window.Remotion;';
                            break;
                        case 'lucide-react':
                            contents = 'const icons = window.LucideIcons; export default icons; Object.assign(exports, icons);';
                            break;
                        case 'framer-motion':
                            contents = 'export const { motion, AnimatePresence, useAnimation, useMotionValue, useTransform, useTime } = window.FramerMotion; export default window.FramerMotion;';
                            break;
                        case 'gsap':
                            contents = 'export const gsap = window.GSAP; export default window.GSAP;';
                            break;
                        case 'zod':
                            contents = 'export const z = window.Zod; export default window.Zod;';
                            break;
                        default:
                            if (args.path.startsWith('@remotion/google-fonts/')) {
                                contents = 'export const loadFont = () => ({ fontFamily: "sans-serif" });';
                            } else {
                                contents = `export default window["${args.path}"];`;
                            }
                    }
                    return { contents, loader: 'js' };
                });
            },
        }],
        stdin: {
            contents: code,
            resolveDir: '/',
            loader: 'tsx',
        },
    });

    return result.outputFiles[0].text;
};
