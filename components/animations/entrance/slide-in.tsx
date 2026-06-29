"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * SlideIn animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.7)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `opacity`: initial opacity (default: 0)
 * - `distance`: slide distance in px (default: 100)
 * - `direction`: slide direction (default: "up")
 * - `threshold`: intersection observer threshold (default: 0.1)
 * - `once`: whether to animate only once (default: true)
 */
export function SlideIn<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.7,
    ease = "ease-out",
    delay = 0,
    opacity = 0,
    distance = 100,
    direction = "up",
    threshold = 0.1,
    once = true,
    ...props
}: SlideInProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    const directionStyles: Record<string, { translateX: string; translateY: string }> = {
        up: { translateX: "0px", translateY: `${distance}px` },
        down: { translateX: "0px", translateY: `-${distance}px` },
        left: { translateX: `${distance}px`, translateY: "0px" },
        right: { translateX: `-${distance}px`, translateY: "0px" },
    };

    const { translateX, translateY } = directionStyles[direction];

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    "--si-opacity": opacity,
                    "--si-translate-x": translateX,
                    "--si-translate-y": translateY,
                    animation: isInView && `slide-in ${duration}s ${ease} ${delay}s both`,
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

            <style href="slide-in-keyframes" precedence="medium">{`
                @keyframes slide-in {
                    from {
                        opacity: var(--si-opacity);
                        translate: var(--si-translate-x) var(--si-translate-y);
                    }

                    to {
                        opacity: 1;
                        translate: 0 0;
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type SlideInProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.7 */
    duration?: number;
    /** Animation timing function @default "ease-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Initial opacity @default 0 */
    opacity?: number;
    /** Slide distance in px @default 100 */
    distance?: number;
    /** Slide direction @default "up" */
    direction?: "up" | "down" | "left" | "right";
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;