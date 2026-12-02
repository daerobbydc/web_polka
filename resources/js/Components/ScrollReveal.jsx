import { useEffect, useRef, useState } from 'react';

const DIRECTION_TRANSFORMS = {
    up: 'translate-y-8',
    down: '-translate-y-8',
    left: 'translate-x-8',
    right: '-translate-x-8',
    scale: 'scale-[0.95]',
    'blur-up': 'translate-y-6 blur-[4px]',
    none: '',
};

/**
 * SSR-safe scroll-reveal wrapper using IntersectionObserver.
 * Smoothly transitions children into view when scrolled into the viewport.
 */
export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 650,
    threshold = 0.12,
    className = '',
    once = true,
}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (
            typeof window === 'undefined' ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (once) observer.unobserve(el);
                    } else if (!once) {
                        setIsVisible(false);
                    }
                });
            },
            {
                threshold,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, [threshold, once]);

    const hiddenTransform = DIRECTION_TRANSFORMS[direction] ?? DIRECTION_TRANSFORMS.up;

    return (
        <div
            ref={ref}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`transition-all will-change-transform ${
                isVisible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0' : `opacity-0 ${hiddenTransform}`
            } ${className}`}
        >
            {children}
        </div>
    );
}
