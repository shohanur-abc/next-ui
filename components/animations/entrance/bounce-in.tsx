"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * BounceIn animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.8)
 * - `ease`: animation timing function (default: "cubic-bezier(.22, 1, .36, 1)")
 * - `delay`: animation delay in seconds (default: 0)
 * - `opacity`: initial opacity (default: 0)
 * - `scale`: initial scale (default: 0.3)
 * - `distance`: bounce distance in px (default: 40)
 * - `threshold`: intersection observer threshold (default: 0.1)
 * - `once`: whether to animate only once (default: true)
 */
export function BounceIn<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.8,
    ease = "cubic-bezier(.22, 1, .36, 1)",
    delay = 0,
    opacity = 0,
    scale = 0.3,
    distance = 40,
    threshold = 0.1,
    once = true,
    ...props
}: BounceInProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    "--bn-opacity": opacity,
                    "--bn-scale": scale,
                    "--bn-distance": `${distance}px`,
                    animation: isInView
                        ? `bounce-in ${duration}s ${ease} ${delay}s both`
                        : "none",
                    ...style,
                }}
                className={cn(
                    !isInView && "opacity-0",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="bounce-in-keyframes" precedence="medium">{`
                @keyframes bounce-in {
                    0% {
                        opacity: var(--bn-opacity);
                        transform: scale(var(--bn-scale)) translateY(var(--bn-distance));
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.05) translateY(calc(var(--bn-distance) * -.2));
                    }
                    70% {
                        transform: scale(.95) translateY(calc(var(--bn-distance) * .05));
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BounceInProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.8 */
    duration?: number;
    /** Animation timing function @default "cubic-bezier(.22, 1, .36, 1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Initial opacity @default 0 */
    opacity?: number;
    /** Initial scale @default 0.3 */
    scale?: number;
    /** Bounce distance in px @default 40 */
    distance?: number;
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;