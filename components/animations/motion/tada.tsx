import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Tada animation component — a celebratory pop + rotate (one-shot).
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 1)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `scale`: peak scale (default: 1.1)
 * - `rotate`: rotation amplitude in degrees (default: 6)
 */
export function Tada<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 1,
    ease = "ease-out",
    delay = 0,
    scale = 1.1,
    rotate = 6,
    ...props
}: TadaProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--ta-scale": scale,
                    "--ta-rot": `${rotate}deg`,
                    animation: `tada ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="tada-keyframes" precedence="medium">{`
                @keyframes tada {
                    0%   { transform: scale(1) rotate(0); }
                    15%  { transform: scale(var(--ta-scale)) rotate(calc(var(--ta-rot) * -1)); }
                    30%  { transform: scale(var(--ta-scale)) rotate(var(--ta-rot)); }
                    45%  { transform: scale(var(--ta-scale)) rotate(calc(var(--ta-rot) * -.6)); }
                    60%  { transform: scale(var(--ta-scale)) rotate(calc(var(--ta-rot) * .6)); }
                    75%  { transform: scale(1.02)           rotate(calc(var(--ta-rot) * -.3)); }
                    100% { transform: scale(1) rotate(0); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type TadaProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 1 */
    duration?: number;
    /** Animation timing function @default "ease-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Peak scale @default 1.1 */
    scale?: number;
    /** Rotation amplitude in degrees @default 6 */
    rotate?: number;
} & ComponentPropsWithoutRef<T>;
