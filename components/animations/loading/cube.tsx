import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Cube loader — a rotating 3D cube flipping on two axes.
 *
 * Pass `asChild` to slot onto a custom element, or render its own div.
 *
 * Props:
 * - `size`: cube edge length in px (default: 36)
 * - `duration`: one rotation in seconds (default: 2.4)
 * - `color`: cube color (default: "var(--primary)")
 */
export function Cube<T extends ElementType = "div">({
    as,
    asChild,
    className,
    style,

    size = 36,
    duration = 2.4,
    color = "var(--primary)",
    ...props
}: CubeProps<T>) {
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
                    backgroundColor: color,
                    borderRadius: "4px",
                    animation: `cube-flip ${duration}s ease-in-out infinite`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            />

            <style href="cube-loader-keyframes" precedence="medium">{`
                @keyframes cube-flip {
                    0%   { transform: perspective(120px) rotateX(0)      rotateY(0); }
                    50%  { transform: perspective(120px) rotateX(-180deg) rotateY(0); }
                    100% { transform: perspective(120px) rotateX(-180deg) rotateY(-180deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type CubeProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Cube edge length in px @default 36 */
    size?: number;
    /** One rotation in seconds @default 2.4 */
    duration?: number;
    /** Cube color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
