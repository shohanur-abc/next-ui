"use client";
import type { ComponentPropsWithoutRef, ElementType, MouseEvent } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * RippleClick interaction — a Material-style ripple emanating from click origin.
 *
 * On click, a circular wave expands from the pointer position. Supports
 * multiple concurrent ripples.
 *
 * Props:
 * - `color`: ripple color (default: "var(--primary)")
 * - `duration`: ripple animation duration in ms (default: 600)
 * - `opacity`: ripple opacity 0-100 (default: 25)
 */
export function RippleClick<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    color = "var(--primary)",
    duration = 600,
    opacity = 25,
    onClick,
    ...props
}: RippleClickProps<T>) {
    const Component = asChild ? Slot : as || "div";

    function handleClick(e: MouseEvent<HTMLElement>) {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const size = Math.max(rect.width, rect.height) * 2;

        const ripple = document.createElement("span");
        ripple.className = "absolute rounded-[inherit] pointer-events-none";
        Object.assign(ripple.style, {
            left: `${x - size / 2}px`,
            top: `${y - size / 2}px`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            opacity: String(opacity / 100),
            animation: `rc-expand ${duration}ms ease-out forwards`,
            zIndex: "0",
        });

        el.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
        onClick?.(e);
    }

    return (
        <>
            <Component
                {...props}
                onClick={handleClick}
                style={{ position: "relative", overflow: "hidden", ...style }}
                className={cn(className)}
            >
                {children}
            </Component>

            <style href="ripple-click-keyframes" precedence="medium">{`
                @keyframes rc-expand {
                    from { transform: scale(0); opacity: 1; }
                    to   { transform: scale(1); opacity: 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RippleClickProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Ripple color @default "var(--primary)" */
    color?: string;
    /** Ripple animation duration in ms @default 600 */
    duration?: number;
    /** Ripple opacity 0-100 @default 25 */
    opacity?: number;
} & ComponentPropsWithoutRef<T>;
