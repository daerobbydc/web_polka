'use client';

import { ReactNode, useRef, useEffect, useState } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  fadeIn?: boolean;
}

export default function ParallaxSection({
  children,
  className = '',
  speed = 0.5,
  direction = 'up',
  fadeIn = true
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [opacity, setOpacity] = useState(fadeIn ? 0 : 1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Check if element is in viewport
      const isInViewport = elementTop < windowHeight && elementTop + elementHeight > 0;
      
      if (isInViewport) {
        setIsVisible(true);
        
        // Calculate parallax offset
        const scrollProgress = (windowHeight - elementTop) / (windowHeight + elementHeight);
        const parallaxOffset = (scrollProgress - 0.5) * 100 * speed;
        setOffset(parallaxOffset);

        // Calculate fade in
        if (fadeIn) {
          const fadeProgress = Math.min(1, Math.max(0, (windowHeight - elementTop) / (windowHeight * 0.5)));
          setOpacity(fadeProgress);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction, fadeIn]);

  const getTransform = () => {
    switch (direction) {
      case 'up':
        return `translateY(${offset}px)`;
      case 'down':
        return `translateY(${-offset}px)`;
      case 'left':
        return `translateX(${offset}px)`;
      case 'right':
        return `translateX(${-offset}px)`;
      default:
        return `translateY(${offset}px)`;
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`transform-gpu transition-opacity duration-500 ${className}`}
      style={{
        transform: getTransform(),
        opacity: isVisible ? opacity : fadeIn ? 0 : 1,
        willChange: 'transform, opacity'
      }}
    >
      {children}
    </div>
  );
}

// Parallax Background
interface ParallaxBackgroundProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
  backgroundSpeed?: number;
  overlayColor?: string;
}

export function ParallaxBackground({
  children,
  className = '',
  backgroundImage,
  backgroundSpeed = 0.3,
  overlayColor = 'rgba(10, 22, 40, 0.7)'
}: ParallaxBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bgPosition, setBgPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrolled = window.innerHeight - rect.top;
      setBgPosition(scrolled * backgroundSpeed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [backgroundSpeed]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
    >
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            transform: `translateY(${bgPosition}px) scale(1.1)`,
            willChange: 'transform'
          }}
        />
      )}
      {overlayColor && (
        <div 
          className="absolute inset-0"
          style={{ backgroundColor: overlayColor }}
        />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Floating Particles Background
interface FloatingParticlesProps {
  className?: string;
  particleCount?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
}

export function FloatingParticles({
  className = '',
  particleCount = 20,
  colors = ['#1e3a5f', '#3b82f6', '#60a5fa', '#93c5fd'],
  minSize = 4,
  maxSize = 12
}: FloatingParticlesProps) {
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * (maxSize - minSize) + minSize,
    color: colors[Math.floor(Math.random() * colors.length)],
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}
    </div>
  );
}

// Magnetic Button Effect
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  className = '',
  strength = 30,
  href,
  onClick
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const ref = href ? linkRef.current : buttonRef.current;
    if (!ref) return;
    const rect = ref.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    setPosition({
      x: (x / rect.width) * strength,
      y: (y / rect.height) * strength
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  if (href) {
    return (
      <a
        ref={linkRef}
        href={href}
        className={`inline-block transform-gpu transition-transform duration-200 ease-out ${className}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      className={`transform-gpu transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// Scroll Reveal with 3D
interface ScrollReveal3DProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'rotate';
  delay?: number;
  duration?: number;
  rotateX?: number;
  rotateY?: number;
}

export function ScrollReveal3D({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.8,
  rotateX = 0,
  rotateY = 0
}: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return 'translateY(60px)';
      case 'down':
        return 'translateY(-60px)';
      case 'left':
        return 'translateX(60px)';
      case 'right':
        return 'translateX(-60px)';
      case 'scale':
        return 'scale(0.8)';
      case 'rotate':
        return `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      default:
        return 'translateY(60px)';
    }
  };

  return (
    <div
      ref={ref}
      className={`transform-gpu ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible 
          ? 'translate(0) scale(1) rotateX(0) rotateY(0)' 
          : getInitialTransform(),
        transition: `all ${duration}s cubic-bezier(0.4, 0, 0.2, 1)`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

// Stagger Container for children animations
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 100,
  direction = 'up'
}: StaggerContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <div ref={containerRef} className={className}>
      {childrenArray.map((child, index) => (
        <div
          key={index}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible 
              ? 'translate(0) scale(1)' 
              : direction === 'up' ? 'translateY(40px)' 
              : direction === 'down' ? 'translateY(-40px)'
              : direction === 'left' ? 'translateX(40px)'
              : direction === 'right' ? 'translateX(-40px)'
              : 'scale(0.9)',
            transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1)`,
            transitionDelay: `${index * staggerDelay}ms`
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
