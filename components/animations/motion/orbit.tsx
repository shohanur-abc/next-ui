import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Orbit animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 4)
 * - `ease`: animation timing function (default: "linear")
 * - `delay`: animation delay in seconds (default: 0)
 * - `radius`: orbit radius in px (default: 42)
 * - `size`: item size in px (default: 8)
 */
export function Orbit<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 4,
    ease = "linear",
    delay = 0,
    radius = 42,
    size = 8,
    ...props
}: OrbitProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--or-radius": `${radius}px`,
                    width: `${size}px`,
                    height: `${size}px`,
                    margin: `calc(${size}px / -2) 0 0 calc(${size}px / -2)`,
                    animation: `orbit ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "absolute top-1/2 left-1/2",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="orbit-keyframes" precedence="medium">{`
                @keyframes orbit {
                    from {
                        transform: rotate(0) translateX(var(--or-radius)) rotate(0);
                    }
                    to {
                        transform: rotate(360deg) translateX(var(--or-radius)) rotate(-360deg);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type OrbitProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 4 */
    duration?: number;
    /** Animation timing function @default "linear" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Orbit radius in px @default 42 */
    radius?: number;
    /** Item size in px @default 8 */
    size?: number;
} & ComponentPropsWithoutRef<T>;