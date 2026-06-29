import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Heartbeat animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 1.5)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `scale`: max scale (default: 1.3)
 */
export function Heartbeat<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 1.5,
    ease = "ease-in-out",
    delay = 0,
    scale = 1.3,
    ...props
}: HeartbeatProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--hb-scale": scale,
                    animation: `heartbeat ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="heartbeat-keyframes" precedence="medium">{`
                @keyframes heartbeat {
                    0%, 100% {
                        transform: scale(1);
                    }
                    14% {
                        transform: scale(var(--hb-scale));
                    }
                    28% {
                        transform: scale(1);
                    }
                    42% {
                        transform: scale(var(--hb-scale));
                    }
                    56% {
                        transform: scale(1);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type HeartbeatProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 1.5 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: | "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Max scale @default 1.3 */
    scale?: number;
} & ComponentPropsWithoutRef<T>;