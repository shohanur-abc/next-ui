"use client";

import { cn } from "@/lib/utils";
import {
    useEffect,
    useRef,
    useState,
    type ComponentPropsWithoutRef,
    type CSSProperties,
    type ReactNode,
} from "react";

type VisibleItemsProps<T> = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
    items: T[];
    defaultHeight?: number;
    rootMargin?: string;
    keepMounted?: boolean;
    getItemClassName?: (item: T, index: number) => string | undefined;
    getItemStyle?: (item: T, index: number) => CSSProperties;
    renderItem: (item: T, index: number, visible: boolean) => ReactNode;
};

export function VisibleItems<T>({
    items,
    defaultHeight = 320,
    rootMargin = "600px",
    keepMounted = false,
    className,
    style,
    getItemClassName,
    getItemStyle,
    renderItem,
    ...props
}: VisibleItemsProps<T>) {
    const itemEls = useRef(new Map<number, HTMLDivElement>());
    const seen = useRef(new Set<number>());
    const ioRef = useRef<IntersectionObserver | null>(null);
    const roRef = useRef<ResizeObserver | null>(null);

    const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set());
    const [heights, setHeights] = useState<Map<number, number>>(new Map());

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                setVisibleIds((prev) => {
                    const next = new Set(prev);
                    let changed = false;

                    for (const entry of entries) {
                        const id = Number((entry.target as HTMLElement).dataset.index);

                        if (entry.isIntersecting) {
                            next.add(id);
                            seen.current.add(id);
                            changed = true;
                        } else if (!keepMounted) {
                            next.delete(id);
                            changed = true;
                        }
                    }

                    return changed ? next : prev;
                });
            },
            { rootMargin },
        );

        ioRef.current = io;

        for (const el of itemEls.current.values()) {
            io.observe(el);
        }

        return () => {
            io.disconnect();
            ioRef.current = null;
        };
    }, [rootMargin, keepMounted]);

    useEffect(() => {
        const ro = new ResizeObserver((entries) => {
            setHeights((prev) => {
                let next: Map<number, number> | undefined;

                for (const entry of entries) {
                    const id = Number((entry.target as HTMLElement).dataset.index);
                    const height = Math.ceil(entry.contentRect.height);

                    if (height <= 0) continue;

                    const prevHeight = prev.get(id);

                    // unchanged হলে skip
                    if (prevHeight === height) continue;

                    // only first real change হলে Map clone করবো
                    next ??= new Map(prev);
                    next.set(id, height);
                }

                // কোনো change না হলে same reference return
                return next ?? prev;
            });
        });

        roRef.current = ro;

        for (const el of itemEls.current.values()) {
            ro.observe(el);
        }

        return () => {
            ro.disconnect();
            roRef.current = null;
        };
    }, []);

    const setItemRef = (index: number) => (el: HTMLDivElement | null) => {
        const prev = itemEls.current.get(index);

        if (prev) {
            ioRef.current?.unobserve(prev);
            roRef.current?.unobserve(prev);
            itemEls.current.delete(index);
        }

        if (el) {
            itemEls.current.set(index, el);
            ioRef.current?.observe(el);
            roRef.current?.observe(el);
        }
    };

    return (
        <>
            {items.map((item, index) => {
                const visible = keepMounted
                    ? seen.current.has(index) || visibleIds.has(index)
                    : visibleIds.has(index);

                const height = heights.get(index) ?? defaultHeight;

                return (
                    <div
                        {...props}
                        key={index}
                        ref={setItemRef(index)}
                        data-index={index}
                        className={cn(
                            "h-full [content-visibility:auto]",
                            className,
                            getItemClassName?.(item, index),
                        )}
                        style={{
                            minHeight: visible ? undefined : height,
                            containIntrinsicSize: `${height}px`,
                            ...style,
                            ...getItemStyle?.(item, index),
                        }}
                    >
                        {renderItem(item, index, visible)}
                    </div>
                );
            })}
        </>
    );
}