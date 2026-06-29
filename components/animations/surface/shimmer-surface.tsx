import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * ShimmerSurface animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `baseColor`: base shimmer color (default: "var(--muted)")
 * - `highlightColor`: highlight shimmer color (default: "color-mix(in oklch, var(--muted), white 20%)")
 * - `angle`: gradient angle in degrees (default: 90)
 */
export function Shimmer<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    ease = "ease-in-out",
    delay = 0,
    baseColor = "var(--muted)",
    highlightColor = "color-mix(in oklch, var(--muted), white 20%)",
    angle = 90,
    ...props
}: ShimmerSurfaceProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    backgroundImage: `linear-gradient(${angle}deg, ${baseColor} 30%, ${highlightColor} 50%, ${baseColor} 70%)`,
                    animation: `shimmer ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "bg-size-[200%_100%]",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="shimmer-keyframes" precedence="medium">{`
                @keyframes shimmer {
                    0% {background-position: -200% 0;}
                    100% {background-position: 200% 0;}
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type ShimmerSurfaceProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Base shimmer color @default "var(--muted)" */
    baseColor?: string;
    /** Highlight shimmer color @default "color-mix(in oklch, var(--muted), white 20%)" */
    highlightColor?: string;
    /** Gradient angle in degrees @default 90 */
    angle?: number;
} & ComponentPropsWithoutRef<T>;