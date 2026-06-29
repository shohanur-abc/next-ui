import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * SpinnerRing component — a rotating arc ring loader.
 *
 * Uses a border ring with one transparent quadrant that spins continuously.
 * Pure CSS, loops forever.
 *
 * Props:
 * - `size`: ring diameter in px (default: 32)
 * - `thickness`: border thickness in px (default: 3)
 * - `duration`: rotation duration in seconds (default: 0.8)
 * - `color`: arc color (default: "var(--primary)")
 * - `trackColor`: color of the unfilled ring (default: "transparent")
 */
export function SpinnerRing<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    size = 32,
    thickness = 3,
    duration = 0.8,
    color = "var(--primary)",
    trackColor = "var(--border)",
    ...props
}: SpinnerRingProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    borderWidth: `${thickness}px`,
                    borderStyle: "solid",
                    borderColor: trackColor,
                    borderTopColor: color,
                    borderRadius: "9999px",
                    animation: `spinner-ring ${duration}s linear infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="spinner-ring-keyframes" precedence="medium">{`
                @keyframes spinner-ring {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type SpinnerRingProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Ring diameter in px @default 32 */
    size?: number;
    /** Border thickness in px @default 3 */
    thickness?: number;
    /** Rotation duration in seconds @default 0.8 */
    duration?: number;
    /** Arc color @default "var(--primary)" */
    color?: string;
    /** Color of the unfilled ring @default "var(--border)" */
    trackColor?: string;
} & ComponentPropsWithoutRef<T>;
