import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * GlitchText animation component
 *
 * Props:
 * - `duration`: animation duration in seconds (default: 3)
 * - `ease`: animation timing function (default: "linear")
 * - `delay`: animation delay in seconds (default: 0)
 * - `colorA`: top glitch layer color (default: "oklch(.6 .24 25)")
 * - `colorB`: bottom glitch layer color (default: "oklch(.6 .2 250)")
 * - `skew`: max skew angle in degrees (default: 8)
 * - `active`: whether the glitch animation is active (default: true)
 */
export function GlitchText<T extends ElementType = "span">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 3,
    ease = "linear",
    delay = 0,
    colorA = "oklch(.6 .24 25)",
    colorB = "oklch(.6 .2 250)",
    skew = 8,
    active = true,
    ...props
}: GlitchTextProps<T>) {
    const Component = asChild ? Slot : as || "span";

    return (
        <>
            <Component
                {...props}
                data-text={children}
                style={{
                    "--gt-skew": `${skew}deg`,
                    animation: active ? `glitch-skew ${duration}s ${ease} ${delay}s infinite alternate-reverse` : "none",
                    ...style,
                }}
                className={cn(
                    "relative inline-block",
                    "isolation-isolate",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                <span
                    aria-hidden="true"
                    style={{
                        color: colorA,
                        animation: active ? "glitch-top 2.2s infinite linear alternate-reverse" : "none",
                    }}
                    className={cn(
                        "absolute inset-0 pointer-events-none",
                        "z-[-1]",
                        "motion-reduce:animate-none",
                    )}
                >
                    {children}
                </span>
                <span
                    aria-hidden="true"
                    style={{
                        color: colorB,
                        animation: active ? "glitch-bottom 1.8s infinite linear alternate-reverse" : "none",
                    }}
                    className={cn(
                        "absolute inset-0 pointer-events-none",
                        "z-[-2]",
                        "motion-reduce:animate-none",
                    )}
                >
                    {children}
                </span>
                {children}
            </Component>

            <style href="glitch-text-keyframes" precedence="medium">{`
                @keyframes glitch-skew {
                    5%,
                    45% {
                        transform: skewX(0);
                    }
                    10% {
                        transform: skewX(var(--gt-skew));
                    }
                    15% {
                        transform: skewX(calc(var(--gt-skew) * -.75));
                    }
                    20%,
                    40% {
                        transform: skewX(0);
                    }
                }

                @keyframes glitch-top {
                    2%,
                    64% {
                        transform: translate(2px, -2px);
                        clip-path: inset(0 0 60% 0);
                    }
                    4%,
                    60% {
                        transform: translate(-2px, 2px);
                        clip-path: inset(0 0 60% 0);
                    }
                    62% {
                        transform: translate(2px, 2px);
                        clip-path: inset(0 0 60% 0);
                    }
                }

                @keyframes glitch-bottom {
                    2%,
                    64% {
                        transform: translate(-2px, 0);
                        clip-path: inset(60% 0 0 0);
                    }
                    4%,
                    60% {
                        transform: translate(2px, 0);
                        clip-path: inset(60% 0 0 0);
                    }
                    62% {
                        transform: translate(-2px, 0);
                        clip-path: inset(60% 0 0 0);
                    }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type GlitchTextProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** Animation duration in seconds @default 3 */
    duration?: number;
    /** Animation timing function @default "linear" */
    ease?: string;
    /** Animation delay in seconds @default 0 */
    delay?: number;
    /** Top glitch layer color @default "oklch(.6 .24 25)" */
    colorA?: string;
    /** Bottom glitch layer color @default "oklch(.6 .2 250)" */
    colorB?: string;
    /** Max skew angle in degrees @default 8 */
    skew?: number;
    /** Whether the glitch animation is active @default true */
    active?: boolean;
} & ComponentPropsWithoutRef<T>;