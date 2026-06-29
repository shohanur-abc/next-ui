import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * BouncingDots animation component
 *
 * Props:
 * - `duration`: animation duration for one bounce in seconds (default: 1.2)
 * - `ease`: animation timing function (default: "ease-in-out")
 * - `stagger`: delay between each dot in seconds (default: 0.15)
 * - `size`: dot width & height (default: "0.5rem")
 * - `color`: dot background color (default: "currentColor")
 * - `gap`: gap between dots (default: "4px")
 * - `distance`: bounce distance in px (default: 7)
 * - `count`: number of dots (default: 3)
 */
export function BouncingDots<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 1.2,
    ease = "ease-in-out",
    stagger = 0.15,
    size = "0.5rem",
    color = "currentColor",
    gap = 4,
    distance = 7,
    count = 3,
    ...props
}: BouncingDotsProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                style={{
                    "--bd-distance": `${distance}px`,
                    gap: `${gap}px`,
                    ...style,
                }}
                className={cn(
                    "inline-flex items-center",
                    className,
                )}
            >
                {Array.from({ length: count }).map((_, i) => (
                    <span
                        key={i}
                        style={{
                            width: size,
                            height: size,
                            backgroundColor: color,
                            animation: `bounce-dot ${duration}s ${ease} ${i * stagger}s infinite`,
                        }}
                        className={cn(
                            "inline-block rounded-full",
                            "motion-reduce:animate-none",
                        )}
                    />
                ))}
                {children}
            </Component>

            <style href="bouncing-dots-keyframes" precedence="medium">{`
                @keyframes bounce-dot {
                    0%,
                    80%,
                    100% {
                        translate: 0 0;
                        opacity: .5;
                    }

                    40% {
                        translate: 0 calc(var(--bd-distance) * -1);
                        opacity: 1;
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type BouncingDotsProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration for one bounce in seconds @default 1.2 */
    duration?: number;
    /** Animation timing function @default "ease-in-out" */
    ease?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | "step-start" | "step-end" | (string & {});
    /** Delay between each dot in seconds @default 0.15 */
    stagger?: number;
    /** Dot width & height @default "0.5rem" */
    size?: string;
    /** Dot background color @default "currentColor" */
    color?: string;
    /** Gap between dots @default "4px" */
    gap?: number;
    /** Bounce distance in pixels @default 7 */
    distance?: number;
    /** Number of dots @default 3 */
    count?: number;
} & ComponentPropsWithoutRef<T>;