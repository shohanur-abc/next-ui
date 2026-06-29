import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * GradientBorder surface — an animated rotating gradient frame.
 *
 * Wraps content in a padded box whose border is a conic gradient that spins,
 * revealing a colorful animated outline. Use `padding` to set the border
 * thickness.
 *
 * Props:
 * - `duration`: one rotation in seconds (default: 4)
 * - `padding`: border thickness in px (default: 2)
 * - `radius`: corner radius (default: "0.75rem")
 * - `colors`: gradient stops (default: preset)
 */
export function GradientBorder<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 4,
    padding = 2,
    radius = "0.75rem",
    colors = [
        "var(--color-violet-500)",
        "var(--color-cyan-500)",
        "var(--color-emerald-500)",
        "var(--color-pink-500)",
        "var(--color-violet-500)",
    ],
    ...props
}: GradientBorderProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    padding: `${padding}px`,
                    borderRadius: radius,
                    background: `conic-gradient(from 0deg, ${colors.join(", ")})`,
                    animation: `gb-rotate ${duration}s linear infinite`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                <span
                    className="block"
                    style={{
                        borderRadius: `calc(${radius} - ${padding}px)`,
                        background: "var(--card)",
                    }}
                >
                    {children}
                </span>
            </Component>

            <style href="gradient-border-keyframes" precedence="medium">{`
                @keyframes gb-rotate {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GradientBorderProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** One rotation in seconds @default 4 */
    duration?: number;
    /** Border thickness in px @default 2 */
    padding?: number;
    /** Corner radius @default "0.75rem" */
    radius?: string;
    /** Gradient stops */
    colors?: string[];
} & ComponentPropsWithoutRef<T>;
