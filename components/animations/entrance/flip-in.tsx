"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * FlipIn animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.7)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `rotateX`: initial rotateX in degrees (default: 90)
 * - `perspective`: perspective in px (default: 1000)
 * - `threshold`: intersection observer threshold (default: 0.1)
 * - `once`: whether to animate only once (default: true)
 */
export function FlipIn<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.7,
    ease = "ease-out",
    delay = 0,
    rotateX = 90,
    perspective = 1000,
    threshold = 0.1,
    once = true,
    ...props
}: FlipInProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    "--fl-rotate-x": `${rotateX}deg`,
                    "--fl-perspective": `${perspective}px`,
                    animation: isInView && `flip-in ${duration}s ${ease} ${delay}s both`,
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

            <style href="flip-in-keyframes" precedence="medium">{`
                @keyframes flip-in {
                    from {
                        opacity: 0;
                        transform: perspective(var(--fl-perspective)) rotateX(var(--fl-rotate-x));
                    }
                    to {
                        opacity: 1;
                        transform: perspective(var(--fl-perspective)) rotateX(0);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type FlipInProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.7 */
    duration?: number;
    /** Animation timing function @default "ease-out" */
    ease?: | "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Initial rotateX in degrees @default 90 */
    rotateX?: number;
    /** Perspective in px @default 1000 */
    perspective?: number;
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;