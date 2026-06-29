import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Mesh surface — animated cross-hatched gradient mesh overlay.
 *
 * Renders a pseudo-element grid of crossing lines that slowly shift color.
 * Place as an absolute overlay behind content.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 8)
 * - `opacity`: layer opacity 0-100 (default: 12)
 * - `size`: grid cell size in px (default: 32)
 * - `colors`: two colors for the mesh lines (default: preset)
 */
export function Mesh<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 8,
    opacity = 12,
    size = 32,
    colors = ["var(--primary)", "var(--color-violet-500)"],
    ...props
}: MeshProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                aria-hidden="true"
                style={{
                    opacity: opacity / 100,
                    backgroundSize: `${size}px ${size}px`,
                    backgroundImage: `
                        linear-gradient(var(--m-c1, ${colors[0]}) 1px, transparent 1px),
                        linear-gradient(90deg, var(--m-c1, ${colors[0]}) 1px, transparent 1px),
                        linear-gradient(var(--m-c2, ${colors[1]}) 1px, transparent 1px),
                        linear-gradient(90deg, var(--m-c2, ${colors[1]}) 1px, transparent 1px)
                    `,
                    backgroundPosition: `0 0, ${size / 2}px ${size / 2}px, ${size / 2}px 0, 0 ${size / 2}px`,
                    animation: `mesh-shift ${duration}s linear infinite`,
                    ...style,
                }}
                className={cn("pointer-events-none absolute inset-0 -z-10 motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="mesh-keyframes" precedence="medium">{`
                @keyframes mesh-shift {
                    from { background-position: 0 0, 16px 16px, 16px 0, 0 16px; }
                    to   { background-position: 32px 32px, 48px 48px, 48px 32px, 32px 48px; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type MeshProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 8 */
    duration?: number;
    /** Layer opacity 0-100 @default 12 */
    opacity?: number;
    /** Grid cell size in px @default 32 */
    size?: number;
    /** Two colors for the mesh lines */
    colors?: [string, string];
} & ComponentPropsWithoutRef<T>;
