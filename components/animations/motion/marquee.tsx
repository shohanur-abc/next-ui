import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Marquee animation component — infinite scrolling track.
 *
 * Renders the children twice in a flex track and slides it seamlessly.
 * Pure CSS, loops forever.
 *
 * Props:
 * - `direction`: scroll direction (default: "left")
 * - `speed`: seconds for one full loop (default: 20)
 * - `gap`: gap between items (default: "2rem")
 * - `pauseOnHover`: stop scrolling when hovered (default: false)
 *
 * Note: this component manages its own track structure, so `asChild` is not
 * supported. Use `as` to change the container element.
 */
export function Marquee<T extends ElementType = "div">({
    as,
    children,
    className,
    style,

    direction = "left",
    speed = 20,
    gap = "2rem",
    pauseOnHover = false,
    ...props
}: MarqueeProps<T>) {
    const Component = as || "div";
    const vertical = direction === "up" || direction === "down";
    const reverse = direction === "right" || direction === "down";
    const trackFlex = vertical ? "flex-col" : "flex-row";

    return (
        <>
            <Component
                {...props}
                style={style}
                className={cn(
                    "group flex w-full overflow-hidden",
                    trackFlex,
                    className,
                )}
            >
                <div
                    aria-hidden={false}
                    className={cn(
                        "flex shrink-0 justify-around",
                        trackFlex,
                    )}
                    style={{
                        gap,
                        animation: `${vertical ? "marquee-y" : "marquee-x"} ${speed}s linear infinite`,
                        animationDirection: reverse ? "reverse" : "normal",
                    }}
                >
                    {children}
                </div>
                <div
                    aria-hidden="true"
                    className={cn(
                        "flex shrink-0 justify-around",
                        trackFlex,
                        pauseOnHover && "group-hover:[animation-play-state:paused]",
                    )}
                    style={{
                        gap,
                        animation: `${vertical ? "marquee-y" : "marquee-x"} ${speed}s linear infinite`,
                        animationDirection: reverse ? "reverse" : "normal",
                    }}
                >
                    {children}
                </div>
            </Component>

            <style href="marquee-keyframes" precedence="medium">{`
                @keyframes marquee-x {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-100%); }
                }
                @keyframes marquee-y {
                    from { transform: translateY(0); }
                    to   { transform: translateY(-100%); }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type MarqueeProps<T extends ElementType = "div"> = {
    as?: T;
    /** Scroll direction @default "left" */
    direction?: "left" | "right" | "up" | "down";
    /** Seconds for one full loop @default 20 */
    speed?: number;
    /** Gap between items (any CSS length) @default "2rem" */
    gap?: string;
    /** Stop scrolling when hovered @default false */
    pauseOnHover?: boolean;
    children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "children">;
