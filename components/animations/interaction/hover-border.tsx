import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverBorder interaction — a border color sweep on hover.
 *
 * Uses a conic-gradient rotating border (same technique as GradientBorder but
 * only visible on hover via opacity transition).
 *
 * Props:
 * - `duration`: border rotation in seconds (default: 2)
 * - `padding`: border thickness in px (default: 1.5)
 * - `radius`: corner radius (default: "0.625rem")
 * - `colors`: gradient stops (default: preset)
 * - `transition`: fade-in duration in ms (default: 200)
 */
export function HoverBorder<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    padding = 1.5,
    radius = "0.625rem",
    colors = [
        "var(--primary)",
        "var(--color-violet-500)",
        "var(--color-cyan-500)",
        "var(--primary)",
    ],
    transition = 200,
    ...props
}: HoverBorderProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    padding: `${padding}px`,
                    borderRadius: radius,
                    ...style,
                }}
                className={cn(
                    "group/hb relative overflow-hidden bg-none motion-reduce:animate-none",
                    className,
                )}
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover/hb:opacity-100"
                    style={{
                        borderRadius: radius,
                        background: `conic-gradient(from 0deg, ${colors.join(", ")})`,
                        animation: `hb-rotate ${duration}s linear infinite`,
                    }}
                />
                <span
                    className="relative block"
                    style={{
                        margin: `${padding}px`,
                        borderRadius: `calc(${radius} - ${padding}px)`,
                        background: "var(--card)",
                    }}
                >
                    {children}
                </span>
            </Component>

            <style href="hover-border-keyframes" precedence="medium">{`
                .group\/hb > span[aria-hidden="true"] {
                    transition: opacity ${transition}ms ease;
                }
                @keyframes hb-rotate {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type HoverBorderProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Border rotation in seconds @default 2 */
    duration?: number;
    /** Border thickness in px @default 1.5 */
    padding?: number;
    /** Corner radius @default "0.625rem" */
    radius?: string;
    /** Gradient stops */
    colors?: string[];
    /** Fade-in duration in ms @default 200 */
    transition?: number;
} & ComponentPropsWithoutRef<T>;
