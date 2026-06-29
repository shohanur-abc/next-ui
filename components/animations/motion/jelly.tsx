import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Jelly animation component — a wobbly, jelly-like squish loop.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `squish`: squish factor 0-1 (default: 0.9)
 */
export function Jelly<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    ease = "ease-in-out",
    delay = 0,
    squish = 0.9,
    ...props
}: JellyProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--je-squish": squish,
                    animation: `jelly ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="jelly-keyframes" precedence="medium">{`
                @keyframes jelly {
                    0%, 100% { transform: scale(1, 1); }
                    25%      { transform: scale(var(--je-squish), 1.1); }
                    50%      { transform: scale(1, var(--je-squish)); }
                    75%      { transform: scale(1.05, var(--je-squish)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type JellyProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Squish factor 0-1 @default 0.9 */
    squish?: number;
} & ComponentPropsWithoutRef<T>;
