import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * DualRing loader — two arcs counter-rotating around a shared center.
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: ring diameter in px (default: 48)
 * - `thickness`: border thickness in px (default: 3)
 * - `duration`: one rotation in seconds (default: 1)
 * - `color`: arc color (default: "var(--primary)")
 */
export function DualRing<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 48,
    thickness = 3,
    duration = 1,
    color = "var(--primary)",
    ...props
}: DualRingProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ width: `${size}px`, height: `${size}px`, ...style }}
                className={cn("relative", className)}
            >
                <span
                    className="absolute inset-0 rounded-full motion-reduce:animate-none"
                    style={{
                        borderWidth: `${thickness}px`,
                        borderStyle: "solid",
                        borderColor: `color-mix(in oklch, ${color} 30%, transparent)`,
                        borderTopColor: color,
                        animation: `dual-ring-spin ${duration}s linear infinite`,
                    }}
                />
                <span
                    className="absolute inset-2 rounded-full motion-reduce:animate-none"
                    style={{
                        borderWidth: `${thickness}px`,
                        borderStyle: "solid",
                        borderColor: `color-mix(in oklch, ${color} 20%, transparent)`,
                        borderBottomColor: color,
                        animation: `dual-ring-spin ${duration * 1.3}s linear infinite reverse`,
                    }}
                />
            </Component>

            <style href="dual-ring-keyframes" precedence="medium">{`
                @keyframes dual-ring-spin {
                    from { transform: rotate(0deg); }
                    to   { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type DualRingProps<T extends ElementType = "div"> = {
    as?: T;
    /** Ring diameter in px @default 48 */
    size?: number;
    /** Border thickness in px @default 3 */
    thickness?: number;
    /** One rotation in seconds @default 1 */
    duration?: number;
    /** Arc color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
