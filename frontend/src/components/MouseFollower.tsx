'use client';

import { useState, useEffect, useRef } from 'react';

export default function MouseFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Main mouse follower */}
      <div
        ref={followerRef}
        className={`fixed pointer-events-none z-30 transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        }`}
        style={{
          left: mousePosition.x - 25,
          top: mousePosition.y - 25,
          transform: `translate(${mousePosition.x - 25}px, ${mousePosition.y - 25}px)`,
        }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-sm animate-pulse"></div>
      </div>

      {/* Secondary follower with delay */}
      <div
        className={`fixed pointer-events-none z-20 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 scale-75' : 'opacity-0 scale-0'
        }`}
        style={{
          left: mousePosition.x - 40,
          top: mousePosition.y - 40,
          transform: `translate(${mousePosition.x - 40}px, ${mousePosition.y - 40}px)`,
        }}
      >
        <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-10 blur-md"></div>
      </div>

      {/* Trail effect */}
      <div
        className={`fixed pointer-events-none z-10 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 scale-50' : 'opacity-0 scale-0'
        }`}
        style={{
          left: mousePosition.x - 60,
          top: mousePosition.y - 60,
          transform: `translate(${mousePosition.x - 60}px, ${mousePosition.y - 60}px)`,
        }}
      >
        <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-5 blur-lg"></div>
      </div>
    </>
  );
}