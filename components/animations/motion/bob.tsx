import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Bob animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 3)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `distance`: bob distance in px (default: 6)
 * - `rotate`: bob rotation in degrees (default: 3)
 */
export function Bob<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 3,
    ease = "ease-in-out",
    delay = 0,
    distance = 6,
    rotate = 3,
    ...props
}: BobProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--bob-distance": `${distance}px`,
                    "--bob-rotate": `${rotate}deg`,
                    animation: `bob ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="bob-keyframes" precedence="medium">{`
                @keyframes bob {
                    0%,
                    100%{ transform: translateY(0) rotate(0);}
                    30% { transform: translateY(calc(var(--bob-distance) * -1)) rotate(calc(var(--bob-rotate) * -1));}
                    60% { transform: translateY(calc(var(--bob-distance) * -.5)) rotate(var(--bob-rotate));}
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BobProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 3 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Bob distance in px @default 6 */
    distance?: number;
    /** Bob rotation in degrees @default 3 */
    rotate?: number;
} & ComponentPropsWithoutRef<T>;