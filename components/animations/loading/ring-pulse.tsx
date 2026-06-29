import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * RingPulse loader — concentric pulsing rings expanding outward.
 *
 * Self-contained loader; pass `as` to change the container element.
 *
 * Props:
 * - `size`: center core size in px (default: 16)
 * - `duration`: one loop in seconds (default: 1.5)
 * - `color`: ring color (default: "var(--primary)")
 * - `spread`: final ring diameter multiplier (default: 3.5)
 */
export function RingPulse<T extends ElementType = "div">({
    as,
    className,
    style,

    size = 16,
    duration = 1.5,
    color = "var(--primary)",
    spread = 3.5,
    ...props
}: RingPulseProps<T>) {
    const Component = as || "div";

    return (
        <>
            <Component
                {...props}
                role="status"
                aria-label="Loading"
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    ...style,
                }}
                className={cn("relative motion-reduce:animate-none", className)}
            >
                <span className="absolute inset-0 rounded-full" style={{ backgroundColor: color }} />
                {[0, 1].map((i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border motion-reduce:animate-none"
                        style={{
                            borderColor: color,
                            animation: `ring-pulse ${duration}s ease-out ${(i * duration) / 2}s infinite`,
                            "--rp-spread": String(spread),
                        } as ComponentPropsWithoutRef<T>["style"]}
                    />
                ))}
            </Component>

            <style href="ring-pulse-keyframes" precedence="medium">{`
                @keyframes ring-pulse {
                    0%   { transform: scale(1); opacity: 0.8; }
                    100% { transform: scale(var(--rp-spread)); opacity: 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RingPulseProps<T extends ElementType = "div"> = {
    as?: T;
    /** Center core size in px @default 16 */
    size?: number;
    /** One loop in seconds @default 1.5 */
    duration?: number;
    /** Ring color @default "var(--primary)" */
    color?: string;
    /** Final ring diameter multiplier @default 3.5 */
    spread?: number;
} & ComponentPropsWithoutRef<T>;
