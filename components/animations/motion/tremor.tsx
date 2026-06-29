import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Tremor animation component — a subtle, continuous micro-jitter.
 *
 * Simulates a gentle shake — useful for "live", recording, or unstable states.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.3)
 * - `ease`: animation timing function (default: "linear")
 * - `delay`: animation delay in seconds (default: 0)
 * - `distance`: jitter distance in px (default: 1)
 */
export function Tremor<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.3,
    ease = "linear",
    delay = 0,
    distance = 1,
    ...props
}: TremorProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--tr-dist": `${distance}px`,
                    animation: `tremor ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="tremor-keyframes" precedence="medium">{`
                @keyframes tremor {
                    0%   { transform: translate(0, 0); }
                    25%  { transform: translate(var(--tr-dist), calc(var(--tr-dist) * -1)); }
                    50%  { transform: translate(calc(var(--tr-dist) * -1), var(--tr-dist)); }
                    75%  { transform: translate(var(--tr-dist), var(--tr-dist)); }
                    100% { transform: translate(0, 0); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type TremorProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.3 */
    duration?: number;
    /** Animation timing function @default "linear" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Jitter distance in px @default 1 */
    distance?: number;
} & ComponentPropsWithoutRef<T>;
