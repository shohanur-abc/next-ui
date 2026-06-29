import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverTilt animation component
 *
 * Props:
 * - `duration`: transition duration in seconds (default: 0.4)
 * - `ease`: transition easing (default: "cubic-bezier(.16, 1, .3, 1)")
 * - `delay`: transition delay in seconds (default: 0)
 * - `perspective`: perspective value in px (default: 800)
 * - `rotateX`: rotateX on hover in degrees (default: 6)
 * - `rotateY`: rotateY on hover in degrees (default: -8)
 * - `scale`: scale on hover (default: 1.02)
 */
export function HoverTilt<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.4,
    ease = "cubic-bezier(.16, 1, .3, 1)",
    delay = 0,
    perspective = 800,
    rotateX = 6,
    rotateY = -8,
    scale = 1.02,
    ...props
}: HoverTiltProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--ht-perspective": `${perspective}px`,
                "--ht-rotate-x": `${rotateX}deg`,
                "--ht-rotate-y": `${rotateY}deg`,
                "--ht-scale": scale,
                transition: `transform ${duration}s ${ease} ${delay}s`,
                perspective: `${perspective}px`,
                ...style,
            }}
            className={cn(
                "transform-3d",
                "motion-reduce:transition-none",
                "hover:transform-[perspective(var(--ht-perspective))_rotateX(var(--ht-rotate-x))_rotateY(var(--ht-rotate-y))_scale(var(--ht-scale))]",

                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type HoverTiltProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Transition duration in seconds @default 0.4 */
    duration?: number;
    /** Transition easing @default "cubic-bezier(.16, 1, .3, 1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Transition delay in seconds @default 0 */
    delay?: number;
    /** Perspective value in px @default 800 */
    perspective?: number;
    /** RotateX on hover in degrees @default 6 */
    rotateX?: number;
    /** RotateY on hover in degrees @default -8 */
    rotateY?: number;
    /** Scale on hover @default 1.02 */
    scale?: number;
} & ComponentPropsWithoutRef<T>;