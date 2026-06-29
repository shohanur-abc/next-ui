import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * Bars loader — four vertical bars scaling up and down (audio equalizer).
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `width`: bar width in px (default: 5)
 * - `height`: bar resting height in px (default: 32)
 * - `gap`: gap between bars (default: "0.3rem")
 * - `duration`: one loop in seconds (default: 1)
 * - `color`: bar color (default: "var(--primary)")
 */
export function Bars<T extends ElementType = "div">({
    as,
    className,
    style,

    width = 5,
    height = 32,
    gap = "0.3rem",
    duration = 1,
    color = "var(--primary)",
    ...props
}: BarsProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{
                    gap,
                    "--bar-height": `${height}px`,
                    ...style,
                } as ComponentPropsWithoutRef<T>["style"]}
                className={cn("flex items-end justify-center", className)}
            >
                {[0, 1, 2, 3].map((i) => (
                    <span
                        key={i}
                        className="rounded-full motion-reduce:animate-none"
                        style={{
                            width: `${width}px`,
                            height: "var(--bar-height)",
                            backgroundColor: color,
                            animation: `bars-stretch ${duration}s ease-in-out ${(i % 4) * 0.12}s infinite alternate`,
                        }}
                    />
                ))}
            </Component>

            <style href="bars-loader-keyframes" precedence="medium">{`
                @keyframes bars-stretch {
                    0%   { transform: scaleY(0.3); }
                    100% { transform: scaleY(1); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BarsProps<T extends ElementType = "div"> = {
    as?: T;
    /** Bar width in px @default 5 */
    width?: number;
    /** Bar resting height in px @default 32 */
    height?: number;
    /** Gap between bars @default "0.3rem" */
    gap?: string;
    /** One loop in seconds @default 1 */
    duration?: number;
    /** Bar color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
