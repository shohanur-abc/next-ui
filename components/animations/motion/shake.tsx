import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Shake animation component — horizontal jitter for errors / "no" feedback.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 0.5)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `distance`: shake distance in px (default: 8)
 * - `trigger`: 0 to replay; change value to re-run (handled via key by parent)
 */
export function Shake<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 0.5,
    ease = "ease-in-out",
    delay = 0,
    distance = 8,
    ...props
}: ShakeProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--sh-dist": `${distance}px`,
                    animation: `shake ${duration}s ${ease} ${delay}s both`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="shake-keyframes" precedence="medium">{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20%      { transform: translateX(calc(var(--sh-dist) * -1)); }
                    40%      { transform: translateX(var(--sh-dist)); }
                    60%      { transform: translateX(calc(var(--sh-dist) * -.6)); }
                    80%      { transform: translateX(calc(var(--sh-dist) * .6)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type ShakeProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 0.5 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Shake distance in px @default 8 */
    distance?: number;
} & ComponentPropsWithoutRef<T>;
