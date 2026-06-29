import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverUnderline animation component
 *
 * Props:
 * - `duration`: transition duration in seconds (default: 0.35)
 * - `ease`: transition easing (default: "cubic-bezier(.16, 1, .3, 1)")
 * - `delay`: transition delay in seconds (default: 0)
 * - `color`: underline color (default: "currentColor")
 * - `size`: underline height in px (default: 2)
 * - `offset`: underline offset from bottom in px (default: -2)
 * - `origin`: transform origin (default: "left center")
 */
export function HoverUnderline<T extends ElementType = "span">({
    as,
    asChild,
    children,
    className,

    duration = 0.35,
    ease = "cubic-bezier(.16, 1, .3, 1)",
    delay = 0,
    color = "currentColor",
    size = 2,
    offset = -2,
    origin = "left center",
    ...props
}: HoverUnderlineProps<T>) {
    const Component = asChild ? Slot : as || "span";

    return (
        <Component
            {...props}
            className={cn("group relative no-underline", className)}
        >
            <span
                aria-hidden="true"
                style={{
                    bottom: `${offset}px`,
                    height: `${size}px`,
                    backgroundColor: color,
                    transformOrigin: origin,
                    transition: `scale ${duration}s ${ease} ${delay}s`,
                }}
                className={cn(
                    "absolute left-0 w-full",
                    "scale-x-0",
                    "will-change-transform",
                    "group-hover:scale-x-100",
                    "group-focus-visible:scale-x-100",
                )}
            />
            {children}
        </Component>
    );
}

// ========== types ==========

type HoverUnderlineProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** Transition duration in seconds @default 0.35 */
    duration?: number;
    /** Transition easing @default "cubic-bezier(.16, 1, .3, 1)" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Transition delay in seconds @default 0 */
    delay?: number;
    /** Underline color @default "currentColor" */
    color?: string;
    /** Underline height in px @default 2 */
    size?: number;
    /** Underline offset from bottom in px @default -2 */
    offset?: number;
    /** Transform origin @default "left center" */
    origin?: string;
} & ComponentPropsWithoutRef<T>;