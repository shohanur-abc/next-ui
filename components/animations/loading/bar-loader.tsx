import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * BarLoader component — an indeterminate traveling bar.
 *
 * A small bar slides back and forth (or wraps) across a track to signal
 * progress of an unknown duration. Pure CSS, loops forever.
 *
 * Props:
 * - `width`: track width in px (default: 200)
 * - `height`: bar height in px (default: 6)
 * - `duration`: loop duration in seconds (default: 1.4)
 * - `color`: bar color (default: "var(--primary)")
 * - `trackColor`: track background color (default: "var(--accent)")
 * - `mode`: travel style (default: "indeterminate")
 */
export function BarLoader<T extends ElementType = "div">({
    as,
    asChild,
    className,
    children,
    style,

    width = 200,
    height = 6,
    duration = 1.4,
    color = "var(--primary)",
    trackColor = "var(--accent)",
    mode = "indeterminate",
    ...props
}: BarLoaderProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{
                    width: `${width}px`,
                    height: `${height}px`,
                    backgroundColor: trackColor,
                    borderRadius: "9999px",
                    overflow: "hidden",
                    ...style,
                }}
                className={cn(
                    "relative",
                    className,
                )}
            >
                <Slottable>{children}</Slottable>
                <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 rounded-[inherit] motion-reduce:hidden"
                    style={{
                        width: mode === "indeterminate" ? "40%" : "100%",
                        backgroundColor: color,
                        animation: `${mode === "indeterminate" ? "bar-indeterminate" : "bar-determinate"} ${duration}s ease-in-out infinite`,
                    }}
                />
            </Component>

            <style href="bar-loader-keyframes" precedence="medium">{`
                @keyframes bar-indeterminate {
                    0%   { left: -40%; }
                    100% { left: 100%; }
                }
                @keyframes bar-determinate {
                    0%   { transform: scaleX(0); transform-origin: left; }
                    50%  { transform: scaleX(1); transform-origin: left; }
                    51%  { transform: scaleX(1); transform-origin: right; }
                    100% { transform: scaleX(0); transform-origin: right; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BarLoaderProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Track width in px @default 200 */
    width?: number;
    /** Bar height in px @default 6 */
    height?: number;
    /** Loop duration in seconds @default 1.4 */
    duration?: number;
    /** Bar color @default "var(--primary)" */
    color?: string;
    /** Track background color @default "var(--accent)" */
    trackColor?: string;
    /** Travel style @default "indeterminate" */
    mode?: "indeterminate" | "determinate";
} & ComponentPropsWithoutRef<T>;
