'use client';

import { useState, useEffect } from 'react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Generate random floating elements
    const generateElements = () => {
      const newElements: FloatingElement[] = [];
      for (let i = 0; i < 8; i++) {
        newElements.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 10,
          speed: Math.random() * 0.5 + 0.1,
          opacity: Math.random() * 0.3 + 0.1,
          color: ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981'][Math.floor(Math.random() * 4)],
        });
      }
      setElements(newElements);
    };

    generateElements();

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            width: `${element.size}px`,
            height: `${element.size}px`,
            backgroundColor: element.color,
            opacity: element.opacity,
            transform: `translateY(${scrollY * element.speed}px)`,
            transition: 'transform 0.1s linear',
            animationDelay: `${element.id * 0.5}s`,
            animationDuration: `${3 + element.id * 0.5}s`,
          }}
        />
      ))}

      {/* Additional geometric shapes */}
      <div
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse"
        style={{
          transform: `translateY(${scrollY * 0.2}px)`,
          transition: 'transform 0.1s linear',
        }}
      />
      <div
        className="absolute top-3/4 right-1/4 w-3 h-3 bg-blue-400 rounded animate-bounce"
        style={{
          transform: `translateY(${scrollY * -0.15}px)`,
          transition: 'transform 0.1s linear',
          animationDelay: '1s',
        }}
      />
      <div
        className="absolute top-1/2 left-3/4 w-1 h-8 bg-gradient-to-b from-cyan-400 to-transparent rounded-full"
        style={{
          transform: `translateY(${scrollY * 0.3}px) rotate(${scrollY * 0.1}deg)`,
          transition: 'transform 0.1s linear',
        }}
      />
    </div>
  );
}