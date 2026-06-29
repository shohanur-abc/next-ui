import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * Ripple loader — a single circle emitting expanding ripple rings.
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: core size in px (default: 20)
 * - `duration`: one ring expansion in seconds (default: 1.2)
 * - `color`: ring color (default: "var(--primary)")
 */
export function RippleLoader<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 20,
    duration = 1.2,
    color = "var(--primary)",
    ...props
}: RippleLoaderProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ width: `${size}px`, height: `${size}px`, ...style }}
                className={cn("relative", className)}
            >
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border motion-reduce:animate-none"
                        style={{
                            borderColor: color,
                            animation: `ripple-grow ${duration}s ease-out ${i * (duration / 3)}s infinite`,
                        }}
                    />
                ))}
                <span className="absolute inset-0 rounded-full" style={{ backgroundColor: color }} />
            </Component>

            <style href="ripple-loader-keyframes" precedence="medium">{`
                @keyframes ripple-grow {
                    0%   { transform: scale(0.5); opacity: 1; }
                    100% { transform: scale(3);   opacity: 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RippleLoaderProps<T extends ElementType = "div"> = {
    as?: T;
    /** Core size in px @default 20 */
    size?: number;
    /** One ring expansion in seconds @default 1.2 */
    duration?: number;
    /** Ring color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
