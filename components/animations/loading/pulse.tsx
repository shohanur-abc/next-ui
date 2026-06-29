import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Pulse loader — a single circle breathing in/out (Facebook style).
 *
 * Can wrap a single element (`asChild`) or render its own div.
 *
 * Props:
 * - `size`: diameter in px (default: 40)
 * - `duration`: one loop in seconds (default: 1.2)
 * - `color`: color (default: "var(--primary)")
 * - `opacityI`: starting opacity (default: 0.5)
 */
export function Pulse<T extends ElementType = "div">({
    as,
    asChild,
    className,
    style,

    size = 40,
    duration = 1.2,
    color = "var(--primary)",
    opacityI = 0.5,
    ...props
}: PulseProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: "9999px",
                    backgroundColor: color,
                    "--pulse-op-i": opacityI,
                    animation: `pulse-load ${duration}s ease-in-out infinite alternate`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            />

            <style href="pulse-loader-keyframes" precedence="medium">{`
                @keyframes pulse-load {
                    from { transform: scale(0.5); opacity: var(--pulse-op-i); }
                    to   { transform: scale(1);   opacity: 1; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type PulseProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Diameter in px @default 40 */
    size?: number;
    /** One loop in seconds @default 1.2 */
    duration?: number;
    /** Color @default "var(--primary)" */
    color?: string;
    /** Starting opacity @default 0.5 */
    opacityI?: number;
} & ComponentPropsWithoutRef<T>;
