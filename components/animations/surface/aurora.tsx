import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Aurora surface component — drifting blurred color blobs.
 *
 * Renders a full-bleed layer of soft radial gradients that drift and pulse,
 * creating an animated aurora / mesh-gradient backdrop. Place it as an
 * absolutely-positioned background behind your content.
 *
 * Props:
 * - `duration`: drift duration in seconds (default: 12)
 * - `blur`: backdrop blur amount in px (default: 60)
 * - `opacity`: layer opacity 0-100 (default: 70)
 * - `colors`: gradient stops (default: preset)
 */
export function Aurora<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    duration = 12,
    blur = 60,
    opacity = 70,
    colors = [
        "var(--color-violet-500)",
        "var(--color-cyan-500)",
        "var(--color-emerald-500)",
        "var(--color-pink-500)",
    ],
    ...props
}: AuroraProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <>
            <Component
                {...props}
                aria-hidden="true"
                style={{
                    opacity: opacity / 100,
                    filter: `blur(${blur}px)`,
                    background: `
                        radial-gradient(circle at 20% 30%, ${colors[0]} 0%, transparent 45%),
                        radial-gradient(circle at 80% 20%, ${colors[1]} 0%, transparent 40%),
                        radial-gradient(circle at 70% 80%, ${colors[2]} 0%, transparent 45%),
                        radial-gradient(circle at 25% 75%, ${colors[3]} 0%, transparent 40%)
                    `,
                    backgroundSize: "150% 150%",
                    animation: `aurora ${duration}s ease-in-out infinite alternate`,
                    ...style,
                }}
                className={cn(
                    "pointer-events-none absolute inset-0 -z-10",
                    "motion-reduce:animate-none",
                    className,
                )}
            >
                {children}
            </Component>

            <style href="aurora-keyframes" precedence="medium">{`
                @keyframes aurora {
                    0%   { background-position: 0% 0%; }
                    50%  { background-position: 100% 100%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type AuroraProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Drift duration in seconds @default 12 */
    duration?: number;
    /** Backdrop blur amount in px @default 60 */
    blur?: number;
    /** Layer opacity 0-100 @default 70 */
    opacity?: number;
    /** Gradient stops (4 recommended) */
    colors?: [string, string, string, string];
} & ComponentPropsWithoutRef<T>;
