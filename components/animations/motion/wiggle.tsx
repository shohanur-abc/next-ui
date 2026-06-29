import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Wiggle animation component — quick rotate oscillation about the center.
 *
 * Great for attention states (bells, alerts, nudges).
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 1)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `angle`: rotation amplitude in degrees (default: 8)
 */
export function Wiggle<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 1,
    ease = "ease-in-out",
    delay = 0,
    angle = 8,
    ...props
}: WiggleProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--wg-angle": `${angle}deg`,
                    animation: `wiggle ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "transform-gpu motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="wiggle-keyframes" precedence="medium">{`
                @keyframes wiggle {
                    0%,
                    100% { transform: rotate(0); }
                    20%  { transform: rotate(calc(var(--wg-angle) * -1)); }
                    40%  { transform: rotate(var(--wg-angle)); }
                    60%  { transform: rotate(calc(var(--wg-angle) * -.6)); }
                    80%  { transform: rotate(calc(var(--wg-angle) * .6)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type WiggleProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 1 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Rotation amplitude in degrees @default 8 */
    angle?: number;
} & ComponentPropsWithoutRef<T>;
