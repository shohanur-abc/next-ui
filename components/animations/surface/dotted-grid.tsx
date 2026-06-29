import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * DottedGrid surface — an animated dot-grid overlay (Figma/design-tool style).
 *
 * Props:
 * - `size`: distance between dots in px (default: 24)
 * - `opacity`: layer opacity 0-100 (default: 30)
 * - `color`: dot color (default: "var(--border)")
 * - `dotSize`: dot diameter in px (default: 1.5)
 */
export function DottedGrid<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    size = 24,
    opacity = 30,
    color = "var(--border)",
    dotSize = 1.5,
    ...props
}: DottedGridProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            aria-hidden="true"
            style={{
                opacity: opacity / 100,
                backgroundImage: `radial-gradient(circle, ${color} ${dotSize}px, transparent ${dotSize}px)`,
                backgroundSize: `${size}px ${size}px`,
                ...style,
            }}
            className={cn("pointer-events-none absolute inset-0 -z-10", className)}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type DottedGridProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Distance between dots in px @default 24 */
    size?: number;
    /** Layer opacity 0-100 @default 30 */
    opacity?: number;
    /** Dot color @default "var(--border)" */
    color?: string;
    /** Dot diameter in px @default 1.5 */
    dotSize?: number;
} & ComponentPropsWithoutRef<T>;
