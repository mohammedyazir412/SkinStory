'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    className?: string;
    /** Seconds to wait before animating, for staggered groups */
    delay?: number;
    from?: 'up' | 'left' | 'right' | 'scale';
}

/** Animates its content in the first time it scrolls into view. Styles live in globals.css. */
export default function Reveal({ children, className = '', delay = 0, from = 'up' }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.dataset.visible = 'true';
                    observer.disconnect();
                }
            },
            // The tall top margin counts everything already scrolled past as visible, so fast scrolling never leaves gaps
            { threshold: 0.08, rootMargin: '100000px 0px 0px 0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} data-from={from} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}s` } as CSSProperties}>
            {children}
        </div>
    );
}
