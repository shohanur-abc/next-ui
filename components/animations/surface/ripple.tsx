import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Ripple animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `ease`: animation timing function (default: "ease-out")
 * - `delay`: animation delay between ripples in seconds (default: 1)
 * - `color`: ripple color (default: "currentColor")
 * - `opacityI`: ripple initial opacity (default: 0.7)
 * - `scaleI`: ripple initial scale (default: 0.6)
 * - `scaleF`: ripple final scale (default: 2.5)
 */
export function Ripple<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    ease = "ease-out",
    delay = 1,
    color = "currentColor",
    opacityI = 0.7,
    scaleI = 0.6,
    scaleF = 2.5,
    ...props
}: RippleProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--rp-opacity-i": opacityI,
                    "--rp-scale-i": scaleI,
                    "--rp-scale-f": scaleF,
                    ...style,
                }}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-full",
                    className,
                )}
            >
                {[0, delay].map((d, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="absolute inset-0 -z-1 rounded-[inherit] motion-reduce:animate-none"
                        style={{
                            backgroundColor: color,
                            animation: `ripple ${duration}s ${ease} ${d}s infinite`,
                        }}
                    />
                ))}
                {children}
            </Component>

            <style href="ripple-keyframes" precedence="medium">{`
                @keyframes ripple {
                    0% {
                        opacity: var(--rp-opacity-i);
                        transform: scale(var(--rp-scale-i));
                    }
                    100% {
                        opacity: 0;
                        transform: scale(var(--rp-scale-f));
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RippleProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Animation timing function @default "ease-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay between ripples in seconds @default 1 */
    delay?: number;
    /** Ripple color @default "currentColor" */
    color?: string;
    /** Ripple initial opacity @default 0.7 */
    opacityI?: number;
    /** Ripple initial scale @default 0.6 */
    scaleI?: number;
    /** Ripple final scale @default 2.5 */
    scaleF?: number;
} & ComponentPropsWithoutRef<T>;