import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * Grid loader — a 3×3 grid of squares pulsing in a staggered wave.
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: each cell size in px (default: 8)
 * - `gap`: gap between cells (default: "0.25rem")
 * - `duration`: one loop in seconds (default: 1.4)
 * - `color`: cell color (default: "var(--primary)")
 */
export function Grid<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 8,
    gap = "0.25rem",
    duration = 1.4,
    color = "var(--primary)",
    ...props
}: GridProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ gap, ...style }}
                className={cn("grid grid-cols-3", className)}
            >
                {Array.from({ length: 9 }).map((_, i) => (
                    <span
                        key={i}
                        className="rounded-sm motion-reduce:animate-none"
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                            backgroundColor: color,
                            animation: `grid-fade ${duration}s ease-in-out ${i * 0.1}s infinite alternate`,
                        }}
                    />
                ))}
            </Component>

            <style href="grid-loader-keyframes" precedence="medium">{`
                @keyframes grid-fade {
                    0%   { opacity: 0.2; transform: scale(0.7); }
                    100% { opacity: 1;   transform: scale(1); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GridProps<T extends ElementType = "div"> = {
    as?: T;
    /** Each cell size in px @default 8 */
    size?: number;
    /** Gap between cells @default "0.25rem" */
    gap?: string;
    /** One loop in seconds @default 1.4 */
    duration?: number;
    /** Cell color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
