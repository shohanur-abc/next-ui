import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * ShimmerText animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2)
 * - `angle`: gradient angle in degrees (default: 135)
 * - `shimmerColor`: shimmer highlight color (default: "var(--primary-foreground)")
 * - `baseColor`: base text color (default: "var(--muted-foreground)")
 */
export function ShimmerText<T extends ElementType = "span">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2,
    angle = 135,
    shimmerColor = "var(--primary-foreground)",
    baseColor = "var(--muted-foreground)",
    ...props
}: ShimmerTextProps<T>) {
    const Component = asChild ? Slot : as || "span";

    return (
        <>
            <Component
                {...props}
                style={{
                    backgroundImage: `linear-gradient(${angle}deg, ${baseColor} 0%, ${baseColor} 40%, ${shimmerColor} 50%, ${baseColor} 60%, ${baseColor} 100%)`,
                    animation: `shimmer-text ${duration}s linear infinite`,
                    ...style,
                }}
                className={cn(
                    "bg-clip-text text-transparent bg-size-[200%_100%]",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="shimmer-text-keyframes" precedence="medium">{`
                @keyframes shimmer-text {
                    0% { background-position: 100% 0; }
                    100% { background-position: -100% 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type ShimmerTextProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Gradient angle in degrees @default 135 */
    angle?: number;
    /** Shimmer highlight color @default "var(--primary-foreground)" */
    shimmerColor?: string;
    /** Base text color @default "var(--muted-foreground)" */
    baseColor?: string;
} & ComponentPropsWithoutRef<T>;