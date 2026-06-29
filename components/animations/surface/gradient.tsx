import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Gradient animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 6)
 * - `ease`: animation timing function (default: "ease")
 * - `delay`: animation delay in seconds (default: 0)
 * - `angle`: gradient angle (default: 90 degrees)
 * - `colors`: array of gradient colors (default: preset colors)
 */
export function Gradient<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 6,
    ease = "ease",
    delay = 0,
    angle = 90,
    colors = [
        "var(--primary)",
        "var(--color-violet-500)",
        "var(--color-destructive)",
        "var(--color-pink-500)",
        "var(--color-destructive)",
        "var(--color-cyan-500)",
        "var(--primary)",
    ],
    ...props
}: GradientProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    backgroundImage: `linear-gradient(${angle}deg, ${colors.join(", ")})`,
                    animation: `gradient ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "bg-size-[300%_300%]",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="gradient-keyframes" precedence="medium">{`
                @keyframes gradient {
                    0%   {background-position:   0% 50%;}
                    50%  {background-position: 100% 50%;}
                    100% {background-position:   0% 50%;}
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GradientProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 6 */
    duration?: number;
    /** Animation timing function @default "ease" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Gradient angle @default 90 */
    angle?: number;
    /** Array of gradient colors */
    colors?: string[];
} & ComponentPropsWithoutRef<T>;