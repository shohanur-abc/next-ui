import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Spin animation component — continuous rotation.
 *
 * Props:
 * - `duration`: rotation duration in seconds (default: 1.5)
 * - `ease`: animation timing function (default: "linear")
 * - `delay`: animation delay in seconds (default: 0)
 * - `direction`: rotation direction (default: "normal")
 */
export function Spin<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 1.5,
    ease = "linear",
    delay = 0,
    direction = "normal",
    ...props
}: SpinProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    animation: `spin ${duration}s ${ease} ${delay}s infinite`,
                    animationDirection: direction,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="spin-keyframes" precedence="medium">{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type SpinProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Rotation duration in seconds @default 1.5 */
    duration?: number;
    /** Animation timing function @default "linear" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Rotation direction @default "normal" */
    direction?: "normal" | "reverse";
} & ComponentPropsWithoutRef<T>;
