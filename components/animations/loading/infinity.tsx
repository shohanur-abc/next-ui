import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Infinity loader — a circle travelling a figure-eight / infinite path.
 *
 * Self-contained; `asChild` is not supported (manages its own track).
 *
 * Props:
 * - `size`: track size in px (default: 48)
 * - `duration`: one loop in seconds (default: 1.8)
 * - `thickness`: dot size in px (default: 8)
 * - `color`: dot color (default: "var(--primary)")
 */
export function InfinityLoader<T extends ElementType = "div">({
    as,
    asChild,
    className,
    style,

    size = 48,
    duration = 1.8,
    thickness = 8,
    color = "var(--primary)",
    ...props
}: InfinityLoaderProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ width: `${size}px`, height: `${size}px`, ...style }}
                className={cn("relative motion-reduce:animate-none", className)}
            >
                <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 rounded-full motion-reduce:animate-none"
                    style={{
                        width: `${thickness}px`,
                        height: `${thickness}px`,
                        marginTop: `-${thickness / 2}px`,
                        backgroundColor: color,
                        offsetPath: "path('M 12 24 a 12 12 0 1 1 0 0.01 M 36 24 a 12 12 0 1 1 0 0.01')",
                        offsetRotate: "0deg",
                        animation: `inf-move ${duration}s linear infinite`,
                    }}
                />
            </Component>

            <style href="infinity-loader-keyframes" precedence="medium">{`
                @keyframes inf-move {
                    from { offset-distance: 0%; }
                    to   { offset-distance: 100%; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type InfinityLoaderProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Track size in px @default 48 */
    size?: number;
    /** One loop in seconds @default 1.8 */
    duration?: number;
    /** Dot size in px @default 8 */
    thickness?: number;
    /** Dot color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
