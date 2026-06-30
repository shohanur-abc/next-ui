import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * DotsWave loader — three dots bouncing up in sequence (iOS style).
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: dot diameter in px (default: 12)
 * - `gap`: gap between dots (default: "0.4rem")
 * - `duration`: one loop in seconds (default: 1)
 * - `height`: bounce height in px (default: 14)
 * - `color`: dot color (default: "var(--primary)")
 */
export function DotsWave<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 12,
    gap = "0.4rem",
    duration = 1,
    height = 14,
    color = "var(--primary)",
    ...props
}: DotsWaveProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{ gap, "--dw-height": `${height}px`, ...style } as ComponentPropsWithoutRef<T>["style"]}
                className={cn("flex items-end justify-center", className)}
            >
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="rounded-full motion-reduce:animate-none"
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                            backgroundColor: color,
                            animation: `dots-wave ${duration}s ease-in-out ${i * (duration / 4)}s infinite`,
                        }}
                    />
                ))}
            </Component>

            <style href="dots-wave-keyframes" precedence="medium">{`
                @keyframes dots-wave {
                    0%, 60%, 100% { transform: translateY(0); }
                    30%           { transform: translateY(calc(var(--dw-height) * -1)); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type DotsWaveProps<T extends ElementType = "div"> = {
    as?: T;
    /** Dot diameter in px @default 12 */
    size?: number;
    /** Gap between dots @default "0.4rem" */
    gap?: string;
    /** One loop in seconds @default 1 */
    duration?: number;
    /** Bounce height in px @default 14 */
    height?: number;
    /** Dot color @default "var(--primary)" */
    color?: string;
} & ComponentPropsWithoutRef<T>;
