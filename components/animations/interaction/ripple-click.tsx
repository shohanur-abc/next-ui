"use client";
import {
    useRef,
    type ComponentPropsWithoutRef,
    type ElementType,
    type MouseEvent,
    type Ref,
} from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * RippleClick interaction — a Material-style ripple emanating from click origin.
 *
 * On click, a circular wave expands from the pointer position. Supports
 * multiple concurrent ripples.
 *
 * Props:
 * - `color`: ripple color (default: "currentColor")
 * - `duration`: ripple animation duration in ms (default: 600)
 * - `opacity`: ripple peak opacity 0-100 (default: 25)
 */
export function RippleClick<T extends ElementType = "div">({
    as,
    asChild,
    children,
    className,
    style,
    color = "currentColor",
    duration = 600,
    opacity = 100,
    onClick,
    ref,
    ...props
}: RippleClickProps<T>) {
    const Component = asChild ? Slot : as || "div";
    const containerRef = useRef<HTMLElement | null>(null);

    function setRefs(node: HTMLElement | null) {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
    }

    function handleClick(e: MouseEvent<HTMLElement>) {
        const el = e.currentTarget;
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!prefersReducedMotion) {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const size = Math.max(rect.width, rect.height) * 2;
            const peakOpacity = opacity / 100;

            const ripple = document.createElement("span");
            ripple.className = "absolute rounded-[inherit] pointer-events-none";
            ripple.setAttribute("aria-hidden", "true");
            Object.assign(ripple.style, {
                left: `${x - size / 2}px`,
                top: `${y - size / 2}px`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: color,
                opacity: "0",
                zIndex: "0",
                "--rc-peak-opacity": String(peakOpacity),
                animation: `rc-expand ${duration}ms ease-out forwards`,
            } as Partial<CSSStyleDeclaration>);

            const cleanup = () => ripple.remove();
            ripple.addEventListener("animationend", cleanup, { once: true });
            window.setTimeout(cleanup, duration + 100);

            el.appendChild(ripple);
        }

        onClick?.(e);
    }

    return (
        <>
            <Component
                {...props}
                ref={setRefs}
                onClick={handleClick}
                style={{ position: "relative", overflow: "hidden", ...style }}
                className={cn(className)}
            >
                {children}
            </Component>

            <style href="ripple-click-keyframes" precedence="medium">{`
                @keyframes rc-expand {
                    from { transform: scale(0); opacity: var(--rc-peak-opacity, 0.25); }
                    to   { transform: scale(1); opacity: 0; }
                }
            `}</style>
        </>
    );
}

// ========== types ==========

type RippleClickProps<T extends ElementType = "div"> = {
    as?: T;
    asChild?: boolean;
    /** Ripple color @default "currentColor" */
    color?: string;
    /** Ripple animation duration in ms @default 600 */
    duration?: number;
    /** Ripple peak opacity 0-100 @default 25 */
    opacity?: number;
    ref?: Ref<Element>;
} & Omit<ComponentPropsWithoutRef<T>, "color" | "ref">;