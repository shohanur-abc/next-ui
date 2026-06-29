import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Drift animation component — a slow combined translate + rotate drift.
 *
 * Gives floating, organic motion to decorative elements and blobs.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 8)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `distance`: drift distance in px (default: 20)
 * - `rotate`: rotation amplitude in degrees (default: 8)
 */
export function Drift<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 8,
    ease = "ease-in-out",
    delay = 0,
    distance = 20,
    rotate = 8,
    ...props
}: DriftProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--dr-dist": `${distance}px`,
                    "--dr-rot": `${rotate}deg`,
                    animation: `drift ${duration}s ${ease} ${delay}s infinite alternate`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="drift-keyframes" precedence="medium">{`
                @keyframes drift {
                    0%   { transform: translate(0, 0) rotate(0); }
                    33%  { transform: translate(var(--dr-dist), calc(var(--dr-dist) * -.6)) rotate(var(--dr-rot)); }
                    66%  { transform: translate(calc(var(--dr-dist) * -.5), var(--dr-dist)) rotate(calc(var(--dr-rot) * -1)); }
                    100% { transform: translate(var(--dr-dist), var(--dr-dist)) rotate(0); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type DriftProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 8 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Drift distance in px @default 20 */
    distance?: number;
    /** Rotation amplitude in degrees @default 8 */
    rotate?: number;
} & ComponentPropsWithoutRef<T>;
