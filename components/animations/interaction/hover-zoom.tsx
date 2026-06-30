import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverZoom interaction — a smooth zoom/scale on hover with overflow hidden.
 *
 * Wraps children in an overflow-hidden container and scales them on hover.
 *
 * Props:
 * - `scale`: hover scale factor (default: 1.08)
 * - `duration`: transition duration in ms (default: 300)
 * - `overflow`: overflow behavior (default: "hidden")
 */
export function HoverZoom<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    scale = 1.08,
    duration = 300,
    overflow = "hidden",
    ...props
}: HoverZoomProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                overflow,
                "--hz-scale": scale,
                ...style,
            } as ComponentPropsWithoutRef<T>["style"]}
            className={cn("group/hz transition-transform", className)}
        >
            <span
                className="block transition-transform duration-300 group-hover/hz:scale-(--hz-scale) motion-reduce:transition-none"
                style={{ "--hz-scale": scale, transitionDuration: `${duration}ms` } as React.CSSProperties}
            >
                {children}
            </span>
        </Component>
    );
}

// ========== types ==========

type HoverZoomProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Hover scale factor @default 1.08 */
    scale?: number;
    /** Transition duration in ms @default 300 */
    duration?: number;
    /** Overflow behavior @default "hidden" */
    overflow?: string;
} & ComponentPropsWithoutRef<T>;
