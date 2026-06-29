import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Breathing animation component — a slow, calming opacity + scale pulse.
 *
 * Evokes a meditative breathing rhythm — ideal for status dots, onboarding,
 * and ambient UI.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 4)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `scale`: peak scale (default: 1.08)
 * - `opacityI`: minimum opacity (default: 0.6)
 */
export function Breathing<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 4,
    ease = "ease-in-out",
    delay = 0,
    scale = 1.08,
    opacityI = 0.6,
    ...props
}: BreathingProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--br-scale": scale,
                    "--br-op-i": opacityI,
                    animation: `breathing ${duration}s ${ease} ${delay}s infinite alternate`,
                    ...style,
                }}
                className={cn("motion-reduce:animate-none", className)}
            >
                {children}
            </Component>

            <style href="breathing-keyframes" precedence="medium">{`
                @keyframes breathing {
                    from { transform: scale(1);              opacity: var(--br-op-i); }
                    to   { transform: scale(var(--br-scale)); opacity: 1; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BreathingProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 4 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Peak scale @default 1.08 */
    scale?: number;
    /** Minimum opacity @default 0.6 */
    opacityI?: number;
} & ComponentPropsWithoutRef<T>;
