"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * ZoomIn animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.7)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `opacity`: initial opacity (default: 0)
 * - `scale`: initial scale (default: 0.5)
 * - `threshold`: intersection observer threshold (default: 0.1)
 * - `once`: whether to animate only once (default: true)
 */
export function ZoomIn<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.7,
    ease = "ease-out",
    delay = 0,
    opacity = 0,
    scale = 0.5,
    threshold = 0.1,
    once = true,
    ...props
}: ZoomInProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    "--zi-opacity": opacity,
                    "--zi-scale": scale,
                    animation: isInView && `zoom-in ${duration}s ${ease} ${delay}s both`,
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

            <style href="zoom-in-keyframes" precedence="medium">{`
                @keyframes zoom-in {
                    from {
                        opacity: var(--zi-opacity);
                        scale: var(--zi-scale);
                    }

                    to {
                        opacity: 1;
                        scale: 1;
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type ZoomInProps<T extends ElementType = "div"> = {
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
    /** Initial scale @default 0.5 */
    scale?: number;
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;