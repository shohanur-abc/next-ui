import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * DotsPulse loader — three dots scaling/fading in sequence.
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: dot diameter in px (default: 10)
 * - `gap`: gap between dots (default: "0.5rem")
 * - `duration`: one loop in seconds (default: 1.2)
 * - `color`: dot color (default: "var(--primary)")
 */
export function DotsPulse<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 10,
    gap = "0.5rem",
    duration = 1.2,
    color = "var(--primary)",
    ...props
}: DotsPulseProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ gap, ...style }}
                className={cn("flex items-center", className)}
            >
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="rounded-full motion-reduce:animate-none"
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                            backgroundColor: color,
                            animation: `dots-pulse ${duration}s ease-in-out ${i * (duration / 3)}s infinite`,
                        }}
                    />
                ))}
            </Component>

            <style href="dots-pulse-keyframes" precedence="medium">{`
                @keyframes dots-pulse {
                    0%, 80%, 100% { transform: scale(0.5); opacity: 0.3; }
                    40%           { transform: scale(1);   opacity: 1; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type DotsPulseProps<T extends ElementType = "div"> = {
    as?: T;
    /** Dot diameter in px @default 10 */
    size?: number;
    /** Gap between dots @default "0.5rem" */
    gap?: string;
    /** One loop in seconds @default 1.2 */
    duration?: number;
    /** Dot color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
