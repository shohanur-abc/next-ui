import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Glass morphism component
 *
 * Props:
 * - `blur`: backdrop blur amount in px (default: 12)
 * - `opacity`: background opacity 0-100 (default: 70)
 * - `saturation`: backdrop saturation 0-100 (default: 180)
 * - `color`: background color - supports any CSS color format: oklch, hex, rgb, var(), etc. (default: "oklch(1 0 0)")
 * - `shadow`: enable shadow (default: true)
 * - `shadowIntensity`: shadow opacity 0-100 (default: 10)
 */
export function Glass<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    blur = 12,
    opacity = 70,
    saturation = 180,
    color = "var(--background)",
    shadow = true,
    shadowIntensity = 8,
    ...props
}: GlassProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                backgroundColor: `color-mix(in oklch, ${color} ${opacity}%, transparent)`,
                backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
                boxShadow: shadow
                    ? `0 8px 32px oklch(0 0 0 / ${shadowIntensity}%)`
                    : "none",
                ...style,
            }}
            className={cn(
                "border rounded-md",
                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type GlassProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Backdrop blur amount in px @default 12 */
    blur?: number;
    /** Background opacity 0-100 @default 70 */
    opacity?: number;
    /** Backdrop saturation 0-100 @default 180 */
    saturation?: number;
    /** Background color - supports oklch, hex, rgb, var(), etc. @default "oklch(1 0 0)" */
    color?: string;
    /** Enable shadow @default true */
    shadow?: boolean;
    /** Shadow opacity 0-100 @default 10 */
    shadowIntensity?: number;
} & ComponentPropsWithoutRef<T>;