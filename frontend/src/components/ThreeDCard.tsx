'use client';

import { ReactNode, useRef, useState } from 'react';

interface ThreeDCardProps {
  children: ReactNode;
  className?: string;
  rotateX?: number;
  rotateY?: number;
  scale?: number;
  glowColor?: string;
}

export default function ThreeDCard({
  children,
  className = '',
  rotateX = 10,
  rotateY = 10,
  scale = 1.02,
  glowColor = 'rgba(30, 58, 95, 0.3)'
}: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -rotateX;
    const rotateYValue = ((x - centerX) / centerX) * rotateY;
    
    setTransform(`perspective(1000px) rotateX(${rotateXValue}deg) rotateY(${rotateYValue}deg) scale(${scale})`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
  };

  return (
    <div
      ref={cardRef}
      className={`transform-gpu transition-all duration-200 ease-out ${className}`}
      style={{
        transform,
        boxShadow: isHovered 
          ? `0 25px 50px -12px ${glowColor}, 0 0 40px ${glowColor}` 
          : '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
      {isHovered && (
        <div 
          className="absolute inset-0 rounded-inherit pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${glowColor} 0%, transparent 50%)`,
            opacity: 0.1
          }}
        />
      )}
    </div>
  );
}

// 3D Flip Card Component
interface FlipCard3DProps {
  front: ReactNode;
  back: ReactNode;
  className?: string;
  flipOnClick?: boolean;
}

export function FlipCard3D({ front, back, className = '', flipOnClick = false }: FlipCard3DProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`flip-card ${className}`}
      onClick={() => flipOnClick && setIsFlipped(!isFlipped)}
    >
      <div 
        className="flip-card-inner"
        style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="flip-card-front">
          {front}
        </div>
        <div className="flip-card-back">
          {back}
        </div>
      </div>
    </div>
  );
}

// 3D Floating Element
interface Floating3DProps {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
}

export function Floating3D({ 
  children, 
  className = '',
  amplitude = 20,
  duration = 4,
  delay = 0
}: Floating3DProps) {
  return (
    <div
      className={`animate-float-3d ${className}`}
      style={{
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`
      }}
    >
      <div 
        style={{
          transform: `translateZ(${amplitude}px)`
        }}
      >
        {children}
      </div>
    </div>
  );
}

// 3D Button with Press Effect
interface Button3DProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'navy' | 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button3D({ 
  children, 
  onClick, 
  className = '',
  variant = 'navy',
  size = 'md'
}: Button3DProps) {
  const [isPressed, setIsPressed] = useState(false);

  const baseClasses = 'relative font-semibold rounded-xl transition-all duration-150 transform-gpu';
  
  const variantClasses = {
    navy: 'bg-gradient-to-r from-navy-900 to-navy-700 text-white shadow-lg shadow-navy-900/30',
    gold: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-navy-900 shadow-lg shadow-yellow-400/30',
    outline: 'border-2 border-navy-700 text-navy-700 hover:bg-navy-50'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      style={{
        transform: isPressed 
          ? 'translateY(2px) translateZ(-5px) scale(0.98)' 
          : 'translateY(0) translateZ(0) scale(1)',
        boxShadow: isPressed 
          ? '0 2px 10px rgba(30, 58, 95, 0.2)' 
          : '0 10px 30px rgba(30, 58, 95, 0.2), 0 4px 6px rgba(30, 58, 95, 0.1)'
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onClick={onClick}
    >
      <span className="relative z-10">{children}</span>
      <div 
        className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none"
      />
    </button>
  );
}

// 3D Tilt Container
interface TiltContainerProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
}

export function TiltContainer({
  children,
  className = '',
  maxTilt = 15,
  perspective = 1000,
  scale = 1.02
}: TiltContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`,
      transition: 'transform 0.5s ease-out'
    });
  };

  return (
    <div
      ref={containerRef}
      className={`transform-gpu ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
