"use client";
import { useEffect, useRef, useState } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

/**
 * Typewriter typography component — types text out one character at a time.
 *
 * Optionally loops (type → pause → delete → retype) and shows a blinking
 * caret. Ideal for hero headlines, rotating taglines, and terminals.
 *
 * Props:
 * - `text`: string to type (default: "")
 * - `speed`: ms per character (default: 60)
 * - `delay`: ms before the first keystroke (default: 0)
 * - `loop`: retype forever (default: false)
 * - `deleteSpeed`: ms per character when deleting (default: 30)
 * - `pause`: ms to hold the full string before deleting, when looping (default: 1500)
 * - `cursor`: show a blinking caret (default: true)
 * - `cursorChar`: caret glyph (default: "|")
 * - `threshold`: intersection observer threshold (default: 0.1)
 */
export function Typewriter<T extends ElementType = "span">({
    as,
    asChild,
    className,
    children,
    style,

    text = "",
    speed = 60,
    delay = 0,
    loop = false,
    deleteSpeed = 30,
    pause = 1500,
    cursor = true,
    cursorChar = "|",
    threshold = 0.1,
    ...props
}: TypewriterProps<T>) {
    const Component = asChild ? Slot : as || "span";
    const { ref, isInView } = useInView<HTMLSpanElement>({ threshold, once: !loop });
    const [display, setDisplay] = useState("");
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!isInView) return;
        let i = 0;
        let deleting = false;
        let cancelled = false;

        const tick = () => {
            if (cancelled) return;

            if (!deleting) {
                setDisplay(text.slice(0, i + 1));
                i++;
                if (i >= text.length) {
                    if (loop) {
                        timerRef.current = setTimeout(() => {
                            deleting = true;
                            tick();
                        }, pause);
                        return;
                    }
                    return; // done
                }
                timerRef.current = setTimeout(tick, speed);
            } else {
                setDisplay(text.slice(0, i - 1));
                i--;
                if (i <= 0) {
                    deleting = false;
                    i = 0;
                    timerRef.current = setTimeout(tick, delay);
                    return;
                }
                timerRef.current = setTimeout(tick, deleteSpeed);
            }
        };

        timerRef.current = setTimeout(tick, delay);
        return () => {
            cancelled = true;
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [isInView, text, speed, delay, loop, deleteSpeed, pause]);

    return (
        <>
            <Component
                ref={ref}
                {...props}
                style={style}
                className={cn(className)}
            >
                <Slottable>{children}</Slottable>
                {display}
                {cursor && (
                    <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block motion-reduce:animate-none"
                        style={{ animation: "tw-blink 1s step-end infinite" }}
                    >
                        {cursorChar}
                    </span>
                )}
            </Component>

            <style href="typewriter-keyframes" precedence="medium">{`
                @keyframes tw-blink {
                    0%, 50%   { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type TypewriterProps<T extends ElementType = "span"> = {
    as?: T;
    asChild?: boolean;
    /** String to type @default "" */
    text?: string;
    /** ms per character @default 60 */
    speed?: number;
    /** ms before the first keystroke @default 0 */
    delay?: number;
    /** Retype forever @default false */
    loop?: boolean;
    /** ms per character when deleting @default 30 */
    deleteSpeed?: number;
    /** ms to hold the full string before deleting, when looping @default 1500 */
    pause?: number;
    /** Show a blinking caret @default true */
    cursor?: boolean;
    /** Caret glyph @default "|" */
    cursorChar?: string;
    /** Intersection observer threshold @default 0.1 */
    threshold?: number;
} & ComponentPropsWithoutRef<T>;
