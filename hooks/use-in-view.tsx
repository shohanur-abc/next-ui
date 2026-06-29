"use client";

import { useEffect, useRef, useState } from "react";


export function useInView<T extends HTMLElement = HTMLElement>({
    threshold = 0.1,
    once = true,
}: UseInViewOptions = {}) {
    const ref = useRef<T | null>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    if (once) observer.disconnect();
                } else if (!once) {
                    setIsInView(false);
                }
            },
            { threshold }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, [threshold, once]);

    return { ref, isInView };
}

interface UseInViewOptions {
    threshold?: number;
    once?: boolean;
}

