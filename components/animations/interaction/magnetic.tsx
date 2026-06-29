"use client";
import type { ComponentPropsWithoutRef, ElementType, MouseEvent } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Magnetic interaction component — element is pulled toward the cursor.
 *
 * On mouse move within the element, it translates a fraction of the cursor
 * offset toward the pointer; on leave it springs back to center. Gives
 * buttons, icons, and links an inviting, tactile magnetism.
 *
 * Props:
 * - `strength`: 0-1 pull factor toward the cursor (default: 0.3)
 * - `radius`: attraction radius in px; beyond this the element stays put (default: 0 = whole element)
 * - `spring`: leave/snap transition in ms (default: 300)
 */
export function Magnetic<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    strength = 0.3,
    radius = 0,
    spring = 300,
    onMouseMove,
    onMouseLeave,
    ...props
}: MagneticProps<T>) {
    const Component = asChild ? Slot : as || "div";

    function handleMove(e: MouseEvent<HTMLElement>) {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);

        if (radius > 0) {
            const dist = Math.hypot(relX, relY);
            if (dist > radius) {
                el.style.transform = "translate(0px, 0px)";
                onMouseMove?.(e);
                return;
            }
        }

        el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
        onMouseMove?.(e);
    }

    function handleLeave(e: MouseEvent<HTMLElement>) {
        e.currentTarget.style.transform = "translate(0px, 0px)";
        onMouseLeave?.(e);
    }

    return (
        <Component
            {...props}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{
                transition: `transform ${spring}ms cubic-bezier(.22, 1, .36, 1)`,
                willChange: "transform",
                ...style,
            }}
            className={cn(
                "motion-reduce:transform-none",
                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type MagneticProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** 0-1 pull factor toward the cursor @default 0.3 */
    strength?: number;
    /** Attraction radius in px; 0 = whole element @default 0 */
    radius?: number;
    /** Leave/snap transition in ms @default 300 */
    spring?: number;
} & ComponentPropsWithoutRef<T>;
