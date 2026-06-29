import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * PulseScale animation component — a gentle breathing scale pulse.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `scale`: target scale factor (default: 1.05)
 */
export function PulseScale<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    ease = "ease-in-out",
    delay = 0,
    scale = 1.05,
    ...props
}: PulseScaleProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--ps-scale": scale,
                    animation: `pulse-scale ${duration}s ${ease} ${delay}s infinite alternate`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="pulse-scale-keyframes" precedence="medium">{`
                @keyframes pulse-scale {
                    from { transform: scale(1); }
                    to   { transform: scale(var(--ps-scale)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type PulseScaleProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Target scale factor @default 1.05 */
    scale?: number;
} & ComponentPropsWithoutRef<T>;
