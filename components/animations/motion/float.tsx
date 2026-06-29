import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Float animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 3)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `delay`: animation delay in seconds (default: 0)
 * - `translateY`: vertical movement distance in px (default: 10)
 */
export function Float<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 3,
    ease = "ease-in-out",
    delay = 0,
    translateY = 10,
    ...props
}: FloatProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--fl-translate-y": `${translateY}px`,
                    animation: `float ${duration}s ${ease} ${delay}s infinite`,
                    ...style,
                }}
                className={cn(
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="float-keyframes" precedence="medium">{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(var(--fl-translate-y));
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type FloatProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 3 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: | "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Vertical movement distance in px @default 10 */
    translateY?: number;
} & ComponentPropsWithoutRef<T>;