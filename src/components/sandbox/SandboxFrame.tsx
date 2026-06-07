"use client";

import React, { useEffect, useRef, useState } from 'react';

interface SandboxFrameProps {
    compiledCode: string;
    inputProps: any;
    width: number;
    height: number;
    duration: number;
    onError?: (error: string) => void;
}

/**
 * SandboxFrame executes compiled AI code inside a truly isolated <iframe>.
 * This prevents the main dashboard from crashing if the AI code is broken.
 */
export const SandboxFrame: React.FC<SandboxFrameProps> = ({
    compiledCode,
    inputProps,
    width,
    height,
    duration,
    onError
}) => {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [isReady, setIsReady] = useState(false);

    // This is the HTML that will be injected into the iframe
    // It pre-loads React and Remotion from the parent window to save bandwidth
    const srcDoc = `
        <!DOCTYPE html>
        <html>
            <head>
                <style>
                    body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: visible; background: transparent; }
                    #root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
                    .error-container { 
                        background: #fffafa; color: #d00; padding: 20px; 
                        font-family: system-ui, sans-serif; border-radius: 8px; 
                        margin: 20px; border: 1px solid #fee; 
                    }
                </style>
            </head>
            <body>
                <div id="root"></div>
                <script>
                    // Receive dependencies from parent
                    window.React = window.parent.React;
                    window.ReactDOM = window.parent.ReactDOM;
                    window.Remotion = window.parent.Remotion;
                    window.RemotionPlayer = window.parent.RemotionPlayer;
                    window.LucideIcons = window.parent.LucideIcons;
                    window.FramerMotion = window.parent.FramerMotion;
                    window.GSAP = window.parent.GSAP;
                    window.Zod = window.parent.Zod;

                    // Support modern React JSX runtime calls manually if they leak out
                    window.jsx = window.React.createElement;
                    window.jsxs = window.React.createElement;
                    window.Fragment = window.React.Fragment;

                    window.addEventListener('message', (event) => {
                        if (event.data.type === 'RENDER') {
                            const { code, props, config } = event.data;
                            renderVideo(code, props, config);
                        }
                    });

                    function renderVideo(code, props, config) {
                        const root = document.getElementById('root');
                        try {
                            // 1. Eval the code
                            const exports = {};
                            const module = { exports };
                            
                            // The code is an IIFE that puts its output in window.VideoComponent
                            const script = document.createElement('script');
                            script.text = \`
                                try {
                                    \${code}
                                    const exports = VideoComponent;
                                    let TargetComp = exports.default || exports;
                                    
                                    // If TargetComp is an object (bundle exports) but not a function/class,
                                    // attempt to find the first exported function which is likely the component.
                                    if (typeof TargetComp !== 'function' && typeof TargetComp === 'object' && TargetComp !== null) {
                                        const firstExportedFunc = Object.values(TargetComp).find(v => typeof v === 'function');
                                        if (firstExportedFunc) TargetComp = firstExportedFunc;
                                    }

                                    window.__TargetComp = TargetComp;
                                } catch (e) {
                                    window.__Error = e.message;
                                }
                            \`;
                            document.head.appendChild(script);

                            if (window.__Error) throw new Error(window.__Error);

                            const Component = window.__TargetComp;

                            // 2. Mount the Player
                            const { Player } = window.RemotionPlayer;
                            
                                const safeProps = (function createSafeProxy(obj) {
                                    return new Proxy(obj || {}, {
                                        get(target, prop) {
                                            if (typeof prop === 'symbol' || prop === '$$typeof') {
                                                return target[prop];
                                            }
                                            const val = target[prop];
                                            if (val === undefined || val === null) {
                                                return createSafeProxy({});
                                            }
                                            if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
                                                return createSafeProxy(val);
                                            }
                                            return val;
                                        },
                                        toString() { return ""; },
                                        valueOf() { return ""; }
                                    });
                                })(props);

                                const element = React.createElement(Player, {
                                    component: Component,
                                    durationInFrames: config.duration,
                                    compositionWidth: config.width,
                                    compositionHeight: config.height,
                                    fps: 30,
                                    inputProps: safeProps,
                                controls: true,
                                loop: true,
                                style: { 
                                    width: '100%', 
                                    height: '100%'
                                },
                                errorFallback: ({ error }) => {
                                    return React.createElement('div', { className: 'error-container', key: 'error-wrap' }, [
                                        React.createElement('h3', { key: 'error-h' }, 'Runtime error in video'),
                                        React.createElement('pre', { key: 'error-p' }, error.message)
                                    ]);
                                }
                            });

                            // Ensure we only create the root once to avoid React warnings
                            if (!window.__ReactRoot) {
                                window.__ReactRoot = window.ReactDOM.createRoot(root);
                            }
                            window.__ReactRoot.render(element);
                            
                        } catch (err) {
                            console.error("Sandbox Render Error:", err);
                            root.innerHTML = \`<div class="error-container"><h3>Compilation/Mount Error</h3><pre>\${err.message}</pre></div>\`;
                            window.parent.postMessage({ type: 'ERROR', error: err.message }, '*');
                        }
                    }
                    
                    window.parent.postMessage({ type: 'READY' }, '*');
                </script>
            </body>
        </html>
    `;

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.data.type === 'READY') {
                setIsReady(true);
            } else if (event.data.type === 'ERROR') {
                onError?.(event.data.error);
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [onError]);

    useEffect(() => {
        if (isReady && compiledCode && iframeRef.current) {
            iframeRef.current.contentWindow?.postMessage({
                type: 'RENDER',
                code: compiledCode,
                props: inputProps,
                config: { width, height, duration }
            }, '*');
        }
    }, [isReady, compiledCode, inputProps, width, height, duration]);

    return (
        <div className="w-full h-full relative">
            <iframe
                ref={iframeRef}
                srcDoc={srcDoc}
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin"
                title="AI Video Sandbox"
            />
            {!isReady && (
                <div className="absolute inset-0 flex items-center justify-source bg-black/80">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                </div>
            )}
        </div>
    );
};
