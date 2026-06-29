import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * NeonGlow surface — a pulsing neon outer-glow frame.
 *
 * Wraps content in a box with a colored, animated box-shadow that pulses
 * like a neon sign.
 *
 * Props:
 * - `duration`: pulse duration in seconds (default: 2)
 * - `color`: glow color (default: "var(--primary)")
 * - `intensity`: glow spread in px at peak (default: 20)
 * - `borderWidth`: border thickness in px (default: 1)
 */
export function NeonGlow<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    color = "var(--primary)",
    intensity = 20,
    borderWidth = 1,
    ...props
}: NeonGlowProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    borderWidth,
                    borderStyle: "solid",
                    borderColor: color,
                    "--ne-color": color,
                    "--ne-intensity": `${intensity}px`,
                    animation: `neon-pulse ${duration}s ease-in-out infinite alternate`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="neon-glow-keyframes" precedence="medium">{`
                @keyframes neon-pulse {
                    from {
                        box-shadow:
                            0 0 calc(var(--ne-intensity) * 0.3) color-mix(in oklch, var(--ne-color) 30%, transparent),
                            inset 0 0 calc(var(--ne-intensity) * 0.1) color-mix(in oklch, var(--ne-color) 10%, transparent);
                    }
                    to {
                        box-shadow:
                            0 0 var(--ne-intensity) color-mix(in oklch, var(--ne-color) 50%, transparent),
                            0 0 calc(var(--ne-intensity) * 2) color-mix(in oklch, var(--ne-color) 20%, transparent),
                            inset 0 0 calc(var(--ne-intensity) * 0.3) color-mix(in oklch, var(--ne-color) 15%, transparent);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type NeonGlowProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Pulse duration in seconds @default 2 */
    duration?: number;
    /** Glow color @default "var(--primary)" */
    color?: string;
    /** Glow spread in px at peak @default 20 */
    intensity?: number;
    /** Border thickness in px @default 1 */
    borderWidth?: number;
} & ComponentPropsWithoutRef<T>;
