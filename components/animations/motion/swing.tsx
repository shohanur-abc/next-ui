import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Swing animation component — pendulum sway pivoting from the top.
 *
 * Ideal for hanging elements (badges, tags, ornaments) that should feel
 * suspended from above.
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 2.5)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `angle`: sway amplitude in degrees (default: 15)
 */
export function Swing<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 2.5,
    ease = "ease-in-out",
    delay = 0,
    angle = 15,
    ...props
}: SwingProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--sw-angle": `${angle}deg`,
                    transformOrigin: "top center",
                    animation: `swing ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="swing-keyframes" precedence="medium">{`
                @keyframes swing {
                    0%,
                    100% { transform: rotate(0); }
                    25%  { transform: rotate(calc(var(--sw-angle) * -1)); }
                    75%  { transform: rotate(var(--sw-angle)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type SwingProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 2.5 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Sway amplitude in degrees @default 15 */
    angle?: number;
} & ComponentPropsWithoutRef<T>;
