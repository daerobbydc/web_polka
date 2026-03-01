'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  type?: 'chars' | 'words' | 'lines';
  animation?: 'fade' | 'slide' | 'scale' | 'typewriter' | 'wave';
  delay?: number;
  staggerDelay?: number;
  once?: boolean;
}

export default function AnimatedText({
  text,
  className = '',
  type = 'chars',
  animation = 'fade',
  delay = 0,
  staggerDelay = 50,
  once = true
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            setHasAnimated(true);
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [once]);

  const splitText = () => {
    switch (type) {
      case 'chars':
        return text.split('');
      case 'words':
        return text.split(' ');
      case 'lines':
        return text.split('\n');
      default:
        return text.split('');
    }
  };

  const getAnimationStyle = (index: number, item: string): React.CSSProperties => {
    const baseDelay = delay + (index * staggerDelay);
    const isActive = isVisible && (!once || !hasAnimated);

    const animations: Record<string, React.CSSProperties> = {
      fade: {
        opacity: isActive ? 1 : 0,
        transition: `opacity 0.4s ease ${baseDelay}ms`
      },
      slide: {
        opacity: isActive ? 1 : 0,
        transform: isActive ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.4s ease ${baseDelay}ms`
      },
      scale: {
        opacity: isActive ? 1 : 0,
        transform: isActive ? 'scale(1)' : 'scale(0.5)',
        transition: `all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${baseDelay}ms`
      },
      typewriter: {
        opacity: 1,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        width: isActive ? '100%' : '0%',
        transition: `width ${text.length * 50}ms steps(${text.length}) ${baseDelay}ms`
      },
      wave: {
        opacity: isActive ? 1 : 0,
        transform: isActive ? 'translateY(0)' : 'translateY(10px)',
        transition: `all 0.3s ease ${baseDelay}ms`,
        display: 'inline-block'
      }
    };

    return animations[animation];
  };

  const items = splitText();
  const isWave = animation === 'wave';

  return (
    <div ref={containerRef} className={className}>
      {items.map((item, index) => (
        <span
          key={index}
          style={{
            ...getAnimationStyle(index, item),
            display: type === 'chars' || isWave ? 'inline-block' : 'inline',
            ...(isWave && isVisible && {
              animation: `wave 0.5s ease ${delay + (index * staggerDelay)}ms`
            })
          }}
          className={isWave ? 'animate-wave' : ''}
        >
          {item}
          {type === 'words' && index < items.length - 1 && '\u00A0'}
        </span>
      ))}
    </div>
  );
}

// Typewriter Effect Component
interface TypewriterProps {
  texts: string[];
  className?: string;
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function Typewriter({
  texts,
  className = '',
  speed = 100,
  deleteSpeed = 50,
  pauseDuration = 2000
}: TypewriterProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const text = texts[currentTextIndex];
    
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsDeleting(true);
        return;
      }

      if (isDeleting) {
        setCurrentText(text.substring(0, currentText.length - 1));
        if (currentText.length === 1) {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        setCurrentText(text.substring(0, currentText.length + 1));
        if (currentText.length === text.length - 1) {
          setIsPaused(true);
        }
      }
    }, isPaused ? pauseDuration : isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, isPaused, currentTextIndex, texts, speed, deleteSpeed, pauseDuration]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// Scramble Text Effect
interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  trigger?: 'hover' | 'mount' | 'inView';
}

export function ScrambleText({
  text,
  className = '',
  duration = 1000,
  trigger = 'mount'
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

  const scramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);
    
    const originalText = text;
    const steps = 10;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      const progress = currentStep / steps;
      const revealedLength = Math.floor(progress * originalText.length);
      
      let newText = originalText.substring(0, revealedLength);
      
      for (let i = revealedLength; i < originalText.length; i++) {
        if (originalText[i] === ' ') {
          newText += ' ';
        } else {
          newText += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      
      setDisplayText(newText);
      currentStep++;

      if (currentStep > steps) {
        clearInterval(interval);
        setDisplayText(originalText);
        setIsScrambling(false);
      }
    }, stepDuration);
  };

  useEffect(() => {
    if (trigger === 'mount') {
      scramble();
    } else if (trigger === 'inView' && elementRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            scramble();
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(elementRef.current);
      return () => observer.disconnect();
    }
  }, [trigger]);

  return (
    <span
      ref={elementRef}
      className={`font-mono ${className}`}
      onMouseEnter={trigger === 'hover' ? scramble : undefined}
    >
      {displayText}
    </span>
  );
}

// Counter Animation
interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function Counter({
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  className = ''
}: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

// Gradient Text with Animation
interface GradientTextProps {
  text: string;
  className?: string;
  gradient?: string;
  animate?: boolean;
}

export function GradientText({
  text,
  className = '',
  gradient = 'from-navy-900 via-navy-600 to-navy-900',
  animate = true
}: GradientTextProps) {
  return (
    <span
      className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${
        animate ? 'animate-gradient-x bg-[length:200%_auto]' : ''
      } ${className}`}
    >
      {text}
    </span>
  );
}

// Neon Glow Text
interface NeonTextProps {
  text: string;
  className?: string;
  color?: string;
}

export function NeonText({
  text,
  className = '',
  color = '#1e3a5f'
}: NeonTextProps) {
  return (
    <span
      className={`font-bold ${className}`}
      style={{
        color,
        textShadow: `0 0 10px ${color}40, 0 0 20px ${color}30, 0 0 30px ${color}20`
      }}
    >
      {text}
    </span>
  );
}
