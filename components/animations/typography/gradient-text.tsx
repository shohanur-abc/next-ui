import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * GradientText animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `angle`: gradient angle in degrees (default: 135)
 * - `colors`: array of gradient colors (default: preset)
 */
export function GradientText<T extends ElementType = "span">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    angle = 135,
    colors = [
        "var(--color-emerald-500)",
        "var(--color-rose-500)",
        "var(--color-amber-500)",
        "var(--color-emerald-500)",
    ],
    ...props
}: GradientTextProps<T>) {
    const Component = asChild ? Slot : as || "span";

    const gradientColors = colors.join(", ");

    return (
        <>
            <Component
                {...props}
                style={{
                    backgroundImage: `linear-gradient(${angle}deg, ${gradientColors})`,
                    backgroundSize: "200% auto",
                    animation: `gradient-text ${duration}s linear infinite`,
                    ...style,
                }}
                className={cn(
                    "font-bold tracking-tight",
                    "bg-clip-text text-transparent",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="gradient-text-keyframes" precedence="medium">{`
                @keyframes gradient-text {
                    0% {background-position: 0% center;}
                    100% {background-position: 200% center;}
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GradientTextProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Gradient angle in degrees @default 135 */
    angle?: number;
    /** Array of gradient colors */
    colors?: string[];
} & ComponentPropsWithoutRef<T>;