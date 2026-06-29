import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * Press interaction — a press-down scale on active/click.
 *
 * Props:
 * - `scale`: active/pressed scale (default: 0.96)
 * - `duration`: transition duration in ms (default: 150)
 */
export function Press<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,

    scale = 0.96,
    duration = 150,
    ...props
}: PressProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--pr-scale": scale,
                transition: `transform ${duration}ms ease`,
                ...style,
            } as ComponentPropsWithoutRef<T>["style"]}
            className={cn("active:scale-[var(--pr-scale)] select-none", className)}
        >
            {children}
        </Component>
    );
}

// ========== types ==========

type PressProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Active/pressed scale @default 0.96 */
    scale?: number;
    /** Transition duration in ms @default 150 */
    duration?: number;
} & ComponentPropsWithoutRef<T>;
