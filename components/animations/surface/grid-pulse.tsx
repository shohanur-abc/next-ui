import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * GridPulse surface — a grid of dots that pulses outward from the center.
 *
 * Self-contained; pass `as` to change the container element.
 *
 * Props:
 * - `size`: grid dimension in px (default: 200)
 * - `cellSize`: cell spacing in px (default: 20)
 * - `duration`: one full pulse in seconds (default: 3)
 * - `color`: dot color (default: "var(--primary)")
 * - `dotSize`: dot diameter in px (default: 2)
 */
export function GridPulse<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 200,
    cellSize = 20,
    duration = 3,
    color = "var(--primary)",
    dotSize = 2,
    ...props
}: GridPulseProps<T>) {
    const Component = as || "div";

    const cols = Math.ceil(size / cellSize);
    const rows = cols;
    const centerX = (cols - 1) / 2;
    const centerY = (rows - 1) / 2;
    const maxDist = Math.hypot(centerX, centerY);

    return (
        <>
            <Component
                {...props}
                aria-hidden="true"
                style={{ width: `${size}px`, height: `${size}px`, ...style }}
                className={cn("relative motion-reduce:animate-none", className)}
            >
                {Array.from({ length: cols * rows }).map((_, idx) => {
                    const col = idx % cols;
                    const row = Math.floor(idx / cols);
                    const dist = Math.hypot(col - centerX, row - centerY);
                    const delay = (dist / maxDist) * duration * 0.6;

                    return (
                        <span
                            key={idx}
                            className="absolute rounded-full"
                            style={{
                                width: `${dotSize}px`,
                                height: `${dotSize}px`,
                                left: `${col * cellSize}px`,
                                top: `${row * cellSize}px`,
                                backgroundColor: color,
                                animation: `gp-dot ${duration}s ease-in-out ${delay}s infinite`,
                            }}
                        />
                    );
                })}
            </Component>

            <style href="grid-pulse-keyframes" precedence="medium">{`
                @keyframes gp-dot {
                    0%, 100% { opacity: 0.15; transform: scale(0.6); }
                    50%      { opacity: 1;    transform: scale(1.2); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GridPulseProps<T extends ElementType = "div"> = {
    as?: T;
    /** Grid dimension in px @default 200 */
    size?: number;
    /** Cell spacing in px @default 20 */
    cellSize?: number;
    /** One full pulse in seconds @default 3 */
    duration?: number;
    /** Dot color @default "var(--primary)" */
    color?: string;
    /** Dot diameter in px @default 2 */
    dotSize?: number;
} & ComponentPropsWithoutRef<T>;
