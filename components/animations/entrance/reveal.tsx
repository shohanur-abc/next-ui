"use client";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * Reveal entrance animation — wipes content into view using clip-path.
 *
 * The element is clipped to zero from the chosen direction and expands to
 * fully revealed once it scrolls into view. Pairs beautifully with text,
 * images, and cards for a cinematic unmask.
 *
 * Props:
 * - `direction`: wipe origin (default: "up")
 * - `duration`: animation duration in seconds (default: 0.8)
 * - `ease`: animation timing function (default: "cubic-bezier(.22,1,.36,1)")
 * - `delay`: animation delay in seconds (default: 0)
 * - `threshold`: intersection observer threshold (default: 0.15)
 * - `once`: whether to animate only once (default: true)
 */
export function Reveal<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    direction = "up",
    duration = 0.8,
    ease = "cubic-bezier(.22,1,.36,1)",
    delay = 0,
    threshold = 0.15,
    once = true,
    ...props
}: RevealProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, once });

    const origins: Record<string, string> = {
        up: "inset(0 0 100% 0)",
        down: "inset(100% 0 0 0)",
        left: "inset(0 100% 0 0)",
        right: "inset(0 0 0 100%)",
    };

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={{
                    clipPath: isInView ? "inset(0 0 0 0)" : origins[direction],
                    animation: isInView
                        ? `reveal ${duration}s ${ease} ${delay}s both`
                        : "none",
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none motion-reduce:[clip-path:none]",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="reveal-keyframes" precedence="medium">{`
                @keyframes reveal {
                    from { clip-path: var(--rv-from, inset(0 0 100% 0)); }
                    to   { clip-path: inset(0 0 0 0); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RevealProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Wipe origin @default "up" */
    direction?: "up" | "down" | "left" | "right";
    /** Animation duration in seconds @default 0.8 */
    duration?: number;
    /** Animation timing function @default "cubic-bezier(.22,1,.36,1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Intersection observer threshold @default 0.15 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;
