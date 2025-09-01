'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';

interface ScrollTransformProps {
  children: ReactNode;
  className?: string;
  transform?: 'rotate' | 'scale' | 'translate' | 'skew';
  intensity?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
}

export default function ScrollTransform({
  children,
  className = '',
  transform = 'translate',
  intensity = 50,
  direction = 'vertical',
  reverse = false,
}: ScrollTransformProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate how much of the element is visible
      const visibleTop = Math.max(0, -elementTop);
      const visibleBottom = Math.min(elementHeight, windowHeight - elementTop);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);

      // Calculate progress (0 to 1)
      const progress = visibleHeight / elementHeight;
      setScrollProgress(reverse ? 1 - progress : progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [reverse]);

  const getTransformValue = () => {
    const value = scrollProgress * intensity;

    switch (transform) {
      case 'rotate':
        return direction === 'horizontal'
          ? `rotateY(${value}deg)`
          : `rotateX(${value}deg)`;

      case 'scale':
        const scale = 1 + (value / 100);
        return `scale(${scale})`;

      case 'translate':
        return direction === 'horizontal'
          ? `translateX(${value}px)`
          : `translateY(${value}px)`;

      case 'skew':
        return direction === 'horizontal'
          ? `skewX(${value}deg)`
          : `skewY(${value}deg)`;

      default:
        return 'translateY(0px)';
    }
  };

  return (
    <div
      ref={elementRef}
      className={`transition-transform duration-300 ease-out ${className}`}
      style={{
        transform: getTransformValue(),
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}