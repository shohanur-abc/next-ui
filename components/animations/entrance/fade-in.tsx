"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * FadeIn animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.7)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `opacity`: initial opacity (default: 0)
 * - `translateY`: initial translateY in px (default: 10)
 * - `scaleI`: initial scale (default: 0.95)
 * - `threshold`: intersection observer threshold (default: 0.1)
 * - `once`: whether to animate only once (default: true)
 */
export function FadeIn<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.4,
    ease = "ease-out",
    delay = 0,
    opacity = 0,
    translateY = 50,
    scaleI = 0.95,
    threshold = 0.1,
    once = true,
    ...props
}: FadeInProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    "--fi-opacity": opacity,
                    "--fi-translate-y": `${translateY}px`,
                    "--fi-scale-i": scaleI,
                    animation: isInView && `fade-in ${duration}s ${ease} ${delay}s both`,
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

            <style href="fade-in-keyframes" precedence="medium">{`
                @keyframes fade-in {
                    from {
                        opacity: var(--fi-opacity);
                        translate: 0 var(--fi-translate-y);
                        scale: var(--fi-scale-i);
                    }

                    to {
                        opacity: 1;
                        translate: 0 0;
                        scale: 1;
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type FadeInProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.7 */
    duration?: number;
    /** Animation timing function @default "ease-out" */
    ease?: string;
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Initial opacity @default 0 */
    opacity?: number;
    /** Initial translateY in px @default 10 */
    translateY?: number;
    /** Initial scale @default 0.95 */
    scaleI?: number;
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;