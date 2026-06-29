"use client";
import { useEffect, useRef, useState } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * CountUp typography component — animates a number from `start` to `end`.
 *
 * Uses requestAnimationFrame with an ease-out curve and only fires once the
 * element scrolls into view. Great for stats, metrics, and dashboards.
 *
 * Props:
 * - `end`: target number (default: 100)
 * - `start`: starting number (default: 0)
 * - `duration`: animation duration in seconds (default: 2)
 * - `decimals`: number of decimal places (default: 0)
 * - `prefix`: string before the number (default: "")
 * - `suffix`: string after the number (default: "")
 * - `separator`: thousands separator (default: ",")
 * - `threshold`: intersection observer threshold (default: 0.3)
 * - `once`: whether to animate only once (default: true)
 */
export function CountUp<T extends ElementType = "span">({
    as,
    asChild,
    className,
    children,
    style,

    end = 100,
    start = 0,
    duration = 2,
    decimals = 0,
    prefix = "",
    suffix = "",
    separator = ",",
    threshold = 0.3,
    once = true,
    ...props
}: CountUpProps<T>) {
    const Component = asChild ? Slot : as || "span";
    const { ref, isInView } = useInView<HTMLSpanElement>({ threshold, once });
    const [value, setValue] = useState(start);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        if (!isInView) return;

        let startTime: number | null = null;
        const animate = (ts: number) => {
            if (startTime === null) startTime = ts;
            const progress = Math.min((ts - startTime) / (duration * 1000), 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(start + (end - start) * eased);

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                setValue(end);
            }
        };

        rafRef.current = requestAnimationFrame(animate);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isInView, start, end, duration]);

    const formatted = value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: separator !== "",
    });

    return (
        <Component
            ref={ref}
            {...props}
            style={style}
            className={cn("tabular-nums", className)}
        >
            {prefix}
            {formatted}
            {suffix}
            <Slottable>{children}</Slottable>
        </Component>
    );
}

// ========== types ==========

type CountUpProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** Target number @default 100 */
    end?: number;
    /** Starting number @default 0 */
    start?: number;
    /** Animation duration in seconds @default 2 */
    duration?: number;
    /** Number of decimal places @default 0 */
    decimals?: number;
    /** String before the number @default "" */
    prefix?: string;
    /** String after the number @default "" */
    suffix?: string;
    /** Thousands separator; "" to disable @default "," */
    separator?: string;
    /** Intersection observer threshold @default 0.3 */
    threshold?: number;
    /** Whether to animate only once @default true */
    once?: boolean;
} & ComponentPropsWithoutRef<T>;
