import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * HoverSwap interaction — on hover, the primary content fades out and
 * secondary content (passed via `swap`) fades in.
 *
 * Props:
 * - `swap`: content to show on hover
 * - `duration`: crossfade duration in ms (default: 200)
 */
export function HoverSwap<T extends ElementType = "div">({
    as,
    asChild,
    children,
    swap,
    className,
    style,

    duration = 200,
    ...props
}: HoverSwapProps<T>) {
    const Component = asChild ? Slot : as || "div";

    return (
        <Component
            {...props}
            style={{
                "--hs-dur": `${duration}ms`,
                ...style,
            } as ComponentPropsWithoutRef<T>["style"]}
            className={cn("group/h relative", className)}
        >
            <span className="transition-all group-hover/h:opacity-0 motion-reduce:transition-none" style={{
                transitionDuration: "var(--hs-dur)",
            }}>
                {children}
            </span>
            {swap && (
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all motion-reduce:transition-none group-hover/h:opacity-100 group-hover/h:translate-x-0 group-hover/h:translate-y-0 group-hover/h:rotate-0" style={{
                    transitionDuration: "var(--hs-dur)",
                }}>
                    {swap}
                </span>
            )}
        </Component>
    );
}

// ========== types ==========

type HoverSwapProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Content to show on hover */
    swap?: React.ReactNode;
    /** Crossfade duration in ms @default 200 */
    duration?: number;
} & ComponentPropsWithoutRef<T>;
