import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverShine animation component
 *
 * Props:
 * - `duration`: transition duration in seconds (default: 0.75)
 * - `ease`: transition easing (default: "cubic-bezier(.16, 1, .3, 1)")
 * - `delay`: transition delay in seconds (default: 0)
 * - `from`: starting translateX percentage (default: -130)
 * - `to`: ending translateX percentage (default: 130)
 * - `skew`: skewX angle in degrees (default: -18)
 * - `color`: shine highlight color (default: "oklch(1 0 0/.55)")
 */
export function HoverShine<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.75,
    ease = "cubic-bezier(.16, 1, .3, 1)",
    delay = 0,
    from = -130,
    to = 130,
    skew = -18,
    color = "oklch(1 0 0/.55)",
    ...props
}: HoverShineProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--hs-from": `${from}%`,
                "--hs-to": `${to}%`,
                "--hs-skew": `${skew}deg`,
                ...style,
            }}
            className={cn("group relative overflow-hidden", className)}
        >
            <Slottable>{children}</Slottable>

            <span
                aria-hidden="true"
                style={{
                    background: `linear-gradient(100deg, transparent 20%, oklch(1 0 0/.35) 45%, ${color} 50%, oklch(1 0 0/.35) 55%, transparent 80%)`,
                    transition: `translate ${duration}s ${ease} ${delay}s`,

                }}
                className={cn(
                    "absolute inset-0 pointer-events-none",
                    "translate-x-(--hs-from) skew-x-(--hs-skew)",
                    "group-hover:translate-x-(--hs-to) group-hover:skew-x-(--hs-skew)",
                )}
            />
        </Component>
    );
}

// ========== types ==========

type HoverShineProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Transition duration in seconds @default 0.75 */
    duration?: number;
    /** Transition easing @default "cubic-bezier(.16, 1, .3, 1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Transition delay in seconds @default 0 */
    delay?: number;
    /** Starting translateX percentage @default -130 */
    from?: number;
    /** Ending translateX percentage @default 130 */
    to?: number;
    /** SkewX angle in degrees @default -18 */
    skew?: number;
    /** Shine highlight color @default "oklch(1 0 0/.55)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;