"use client";

import { useId } from "react";

export function DotPattern({
    width = 16,
    height = 16,
    x = 0,
    y = 0,
    cx = 1,
    cy = 1,
    cr = 1,
    className,
    dotClassName,
    maskContent,
    ...props
}: {
    width?: any;
    height?: any;
    x?: any;
    y?: any;
    cx?: any;
    cy?: any;
    cr?: any;
    className?: string;
    dotClassName?: string;
    maskContent?: React.ReactNode;
    [key: string]: any;
}) {
    const id = useId();
    const maskId = id + "-mask";

    return (
        <svg
            aria-hidden="true"
            className={`w-full h-full ${className || ""}`}
            {...props}
        >
            <defs>
                <pattern
                    id={id}
                    width={width * 4}
                    height={height * 4}
                    patternUnits="userSpaceOnUse"
                    patternContentUnits="userSpaceOnUse"
                    x={x}
                    y={y}
                >
                    {[0, 1, 2, 3].map((row) => (
                        [0, 1, 2, 3].map((col) => {
                            const index = row * 4 + col;
                            return (
                                <circle
                                    key={index}
                                    cx={cx + col * width}
                                    cy={cy + row * height}
                                    r={cr}
                                    className={`animate-pulse-dots-${index} ${dotClassName || ""}`}
                                />
                            );
                        })
                    ))}
                </pattern>
                {maskContent && (
                    <mask id={maskId}>
                        <rect width="100%" height="100%" fill="black" />
                        <g fill="white">
                            {maskContent}
                        </g>
                    </mask>
                )}
            </defs>
            <rect
                width="100%"
                height="100%"
                strokeWidth={0}
                fill={`url(#${id})`}
                mask={maskContent ? `url(#${maskId})` : undefined}
            />
        </svg>
    );
}
