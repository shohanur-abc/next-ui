import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverLift animation component
 *
 * Props:
 * - `duration`: transition duration in seconds (default: 0.35)
 * - `ease`: transform easing (default: "cubic-bezier(.16, 1, .3, 1)")
 * - `delay`: transition delay in seconds (default: 0)
 * - `distance`: lift distance on hover in px (default: 6)
 * - `shadow`: box-shadow on hover
 */
export function HoverLift<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.35,
    ease = "cubic-bezier(.16, 1, .3, 1)",
    delay = 0,
    distance = 6,
    shadow = "0 18px 30px -12px oklch(0 0 0/.25), 0 8px 12px -8px oklch(0 0 0/.18)",
    ...props
}: HoverLiftProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--hl-distance": `${distance}px`,
                "--hl-shadow": shadow,
                transition: `translate ${duration}s ${ease} ${delay}s, box-shadow ${duration}s ease ${delay}s, border-color ${duration}s ease ${delay}s`,
                ...style,
            }}
            className={cn(
                "motion-safe:will-change-transform",
                "motion-reduce:transition-none",

                "hover:-translate-y-(--hl-distance)",
                "hover:shadow-(--hl-shadow)",
                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type HoverLiftProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Transition duration in seconds @default 0.35 */
    duration?: number;
    /** Transform easing @default "cubic-bezier(.16, 1, .3, 1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Transition delay in seconds @default 0 */
    delay?: number;
    /** Lift distance on hover in px @default 6 */
    distance?: number;
    /** Box-shadow on hover */
    shadow?: string;
} & ComponentPropsWithoutRef<T>;