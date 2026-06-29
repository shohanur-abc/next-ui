import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * OrbitRing loader — dots equally spaced on a ring, rotating together.
 *
 * Self-contained; pass `as` to change the container element.
 *
 * Props:
 * - `size`: ring diameter in px (default: 48)
 * - `count`: number of dots (default: 8)
 * - `dotSize`: dot diameter in px (default: 5)
 * - `duration`: one rotation in seconds (default: 1.2)
 * - `color`: dot color (default: "var(--primary)")
 */
export function OrbitRing<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 48,
    count = 8,
    dotSize = 5,
    duration = 1.2,
    color = "var(--primary)",
    ...props
}: OrbitRingProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ width: `${size}px`, height: `${size}px`, animation: `orbit-ring-spin ${duration}s linear infinite`, ...style }}
                className={cn("relative motion-reduce:animate-none", className)}
            >
                {Array.from({ length: count }).map((_, i) => {
                    const angle = (360 / count) * i;
                    return (
                        <span
                            key={i}
                            className="absolute left-1/2 top-1/2 rounded-full"
                            style={{
                                width: `${dotSize}px`,
                                height: `${dotSize}px`,
                                backgroundColor: color,
                                opacity: 0.25 + (i / count) * 0.75,
                                transform: `rotate(${angle}deg) translateY(calc(${size / 2}px * -1)) translate(-50%, -50%)`,
                                transformOrigin: "center",
                            }}
                        />
                    );
                })}
            </Component>

            <style href="orbit-ring-keyframes" precedence="medium">{`
                @keyframes orbit-ring-spin {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type OrbitRingProps<T extends ElementType = "div"> = {
    as?: T;
    /** Ring diameter in px @default 48 */
    size?: number;
    /** Number of dots @default 8 */
    count?: number;
    /** Dot diameter in px @default 5 */
    dotSize?: number;
    /** One rotation in seconds @default 1.2 */
    duration?: number;
    /** Dot color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
