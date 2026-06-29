"use client";
import type { ComponentPropsWithoutRef, ElementType, MouseEvent } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Spotlight surface component — a radial highlight that follows the cursor.
 *
 * Wrap any element; a soft radial glow tracks the mouse, revealing an
 * accent tint on hover. The cursor position is passed via CSS custom
 * properties (`--sp-x`, `--sp-y`) and rendered through a mask.
 *
 * Props:
 * - `size`: spotlight radius in px (default: 220)
 * - `color`: spotlight tint color (default: "var(--primary)")
 * - `opacity`: tint opacity 0-100 (default: 12)
 * - `radius`: corner radius for the mask (default: "inherit")
 */
export function Spotlight<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    size = 220,
    color = "var(--primary)",
    opacity = 12,
    radius = "inherit",
    onMouseMove,
    onMouseLeave,
    ...props
}: SpotlightProps<T>) {
    const Component = asChild ? Slot : as || "div";

    function handleMove(e: MouseEvent<HTMLElement>) {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--sp-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--sp-y", `${e.clientY - rect.top}px`);
        el.style.setProperty("--sp-opacity", String(opacity / 100));
        onMouseMove?.(e);
    }

    function handleLeave(e: MouseEvent<HTMLElement>) {
        e.currentTarget.style.setProperty("--sp-opacity", "0");
        onMouseLeave?.(e);
    }

    return (
        <>
            <Component
                {...props}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={{
                    "--sp-size": `${size}px`,
                    "--sp-color": color,
                    "--sp-opacity": 0,
                    "--sp-radius": radius,
                    ...style,
                } as ComponentPropsWithoutRef<T>["style"]}
                className={cn(
                    "relative overflow-hidden",
                    className,
                )}
            >
                <Slottable>{children}</Slottable>

                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-0 motion-reduce:hidden"
                    style={{
                        opacity: "var(--sp-opacity)",
                        background:
                            "radial-gradient(var(--sp-size) circle at var(--sp-x) var(--sp-y), var(--sp-color), transparent 70%)",
                        transition: "opacity 0.2s ease",
                        borderRadius: radius,
                    }}
                />
            </Component>

            <style href="spotlight-keyframes" precedence="medium">{`
                @keyframes spotlight-pulse {
                    0%, 100% { opacity: var(--sp-opacity); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type SpotlightProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Spotlight radius in px @default 220 */
    size?: number;
    /** Spotlight tint color @default "var(--primary)" */
    color?: string;
    /** Tint opacity 0-100 @default 12 */
    opacity?: number;
    /** Corner radius for the mask @default "inherit" */
    radius?: string;
} & ComponentPropsWithoutRef<T>;
