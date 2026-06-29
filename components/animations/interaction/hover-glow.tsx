import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverGlow interaction — a box-shadow glow that appears on hover.
 *
 * Props:
 * - `color`: glow color (default: "var(--primary)")
 * - `intensity`: glow spread in px (default: 16)
 * - `duration`: transition duration in ms (default: 250)
 */
export function HoverGlow<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    color = "var(--primary)",
    intensity = 16,
    duration = 250,
    ...props
}: HoverGlowProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--hg-color": color,
                "--hg-intensity": `${intensity}px`,
                transition: `box-shadow ${duration}ms ease`,
                ...style,
            } as ComponentPropsWithoutRef<T>["style"]}
            className={cn(
                "hover:shadow-[0_0_var(--hg-intensity)_color-mix(in_oklch,var(--hg-color)_35%,transparent)]",
                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type HoverGlowProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Glow color @default "var(--primary)" */
    color?: string;
    /** Glow spread in px @default 16 */
    intensity?: number;
    /** Transition duration in ms @default 250 */
    duration?: number;
} & ComponentPropsWithoutRef<T>;
