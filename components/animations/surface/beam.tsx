import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Beam surface — a sweeping light beam across the container.
 *
 * An animated linear gradient bar sweeps diagonally across the container
 * at an interval, creating a "scanning" or "shining" effect.
 *
 * Props:
 * - `duration`: one sweep in seconds (default: 3)
 * - `delay`: delay between sweeps in seconds (default: 2)
 * - `angle`: beam angle in degrees (default: 65)
 * - `color`: beam color (default: "var(--primary)")
 * - `opacity`: beam opacity 0-100 (default: 8)
 */
export function Beam<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 3,
    delay = 2,
    angle = 65,
    color = "var(--primary)",
    opacity = 8,
    ...props
}: BeamProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{ position: "relative", overflow: "hidden", ...style }}
                className={cn(className)}
            >
                <Slottable>{children}</Slottable>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-0 motion-reduce:hidden"
                    style={{
                        opacity: opacity / 100,
                        background: `linear-gradient(${angle}deg, transparent 40%, ${color} 50%, transparent 60%)`,
                        backgroundSize: "300% 300%",
                        animation: `beam-sweep ${duration}s ease-in-out ${delay}s infinite`,
                    }}
                />
            </Component>

            <style href="beam-keyframes" precedence="medium">{`
                @keyframes beam-sweep {
                    0%   { background-position: 200% 0; }
                    100% { background-position: -100% 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BeamProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** One sweep in seconds @default 3 */
    duration?: number;
    /** Delay between sweeps in seconds @default 2 */
    delay?: number;
    /** Beam angle in degrees @default 65 */
    angle?: number;
    /** Beam color @default "var(--primary)" */
    color?: string;
    /** Beam opacity 0-100 @default 8 */
    opacity?: number;
} & ComponentPropsWithoutRef<T>;
