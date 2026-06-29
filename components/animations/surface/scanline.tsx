import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Scanline surface — retro CRT horizontal scanline overlay.
 *
 * Props:
 * - `opacity`: line opacity 0-100 (default: 8)
 * - `gap`: distance between lines in px (default: 2)
 * - `size`: line thickness in px (default: 1)
 * - `color`: line color (default: "var(--foreground)")
 */
export function Scanline<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    opacity = 8,
    gap = 2,
    size = 1,
    color = "var(--foreground)",
    ...props
}: ScanlineProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            aria-hidden="true"
            style={{
                opacity: opacity / 100,
                backgroundImage: `linear-gradient(to bottom, ${color} 0px, ${color} ${size}px, transparent ${size}px, transparent ${gap + size}px)`,
                backgroundSize: `100% ${gap + size}px`,
                ...style,
            }}
            className={cn("pointer-events-none absolute inset-0 -z-10", className)}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type ScanlineProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Line opacity 0-100 @default 8 */
    opacity?: number;
    /** Distance between lines in px @default 2 */
    gap?: number;
    /** Line thickness in px @default 1 */
    size?: number;
    /** Line color @default "var(--foreground)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
