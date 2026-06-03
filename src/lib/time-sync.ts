import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useEffect, useRef } from 'react';

/**
 * Hook to sync a GSAP timeline with Remotion's frame clock.
 * Use this instead of letting GSAP run its own timer.
 */
export const useGsapFrameSync = (timeline: any) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    useEffect(() => {
        if (timeline) {
            // Force GSAP to the exact time representation of the current frame
            timeline.seek(frame / fps);
        }
    }, [frame, fps, timeline]);
};

/**
 * Utility to calculate a frame-perfect interpolate for Framer Motion.
 */
export const frameSyncValue = (frame: number, startFrame: number, durationFrames: number, startVal: number, endVal: number) => {
    const progress = Math.max(0, Math.min(1, (frame - startFrame) / durationFrames));
    return startVal + (endVal - startVal) * progress;
};
