import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Pulse glow animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 3)
 * - `easing`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `color`: glow color (default: "var(--primary)")
 * - `shadow`: custom glow shadow at the 50% keyframe
 */
export function PulseGlow<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 3,
    easing = "ease-in-out",
    delay = 0,
    color = "var(--primary)",
    shadow = "0 0 22px 6px color-mix(in srgb, var(--pg-color) 45%, transparent), 0 0 44px 12px color-mix(in srgb, var(--pg-color) 18%, transparent)",
    ...props
}: PulseGlowProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--pg-color": color,
                    "--pg-shadow": shadow,
                    animation: `pulse-glow ${duration}s ${easing} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="pulse-glow-keyframes" precedence="medium">{`
                @keyframes pulse-glow {
                    0%,
                    100% {
                        box-shadow:
                            0 0 0 0 color-mix(
                                in srgb,
                                var(--pg-color) 70%,
                                transparent
                            ),
                            0 0 0 0 color-mix(
                                in srgb,
                                var(--pg-color) 30%,
                                transparent
                            );
                    }

                    50% {
                        box-shadow: var(--pg-shadow);
                    }
                }
            `}</style>
        </>
    );
}

type PulseGlowProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 3 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    easing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Glow color @default "var(--primary)" */
    color?: string;
    /** Custom shadow at 50% keyframe */
    shadow?: string;
} & ComponentPropsWithoutRef<T>;