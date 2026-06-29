import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverPop interaction — a bouncy scale-up on hover.
 *
 * Props:
 * - `scale`: hover scale factor (default: 1.06)
 * - `spring`: transition easing (default: "cubic-bezier(.34,1.56,.64,1)")
 * - `duration`: transition duration in ms (default: 200)
 */
export function HoverPop<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    scale = 1.06,
    spring = "cubic-bezier(.34,1.56,.64,1)",
    duration = 200,
    ...props
}: HoverPopProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--hp-scale": scale,
                transition: `transform ${duration}ms ${spring}`,
                ...style,
            } as ComponentPropsWithoutRef<T>["style"]}
            className={cn(
                "hover:scale-[var(--hp-scale)] active:scale-[calc(var(--hp-scale)-0.04)]",
                className,
            )}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type HoverPopProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Hover scale factor @default 1.06 */
    scale?: number;
    /** Spring easing @default "cubic-bezier(.34,1.56,.64,1)" */
    spring?: string;
    /** Transition duration in ms @default 200 */
    duration?: number;
} & ComponentPropsWithoutRef<T>;
