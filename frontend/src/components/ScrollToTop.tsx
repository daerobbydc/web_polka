'use client';

import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Show button when page is scrolled up to given distance
  const toggleVisibility = () => {
    if (typeof window !== 'undefined' && window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Update scroll progress
  const updateScrollProgress = () => {
    if (typeof window !== 'undefined') {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrolled / maxHeight) * 100);
    }
  };

  // Set the scroll event listener
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', toggleVisibility);
      window.addEventListener('scroll', updateScrollProgress);

      // Initial call
      toggleVisibility();
      updateScrollProgress();

      return () => {
        window.removeEventListener('scroll', toggleVisibility);
        window.removeEventListener('scroll', updateScrollProgress);
      };
    }
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      setIsScrolling(true);

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });

      // Reset scrolling state after animation
      setTimeout(() => {
        setIsScrolling(false);
      }, 1000);
    }
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className={`
            fixed bottom-8 right-8 z-50
            w-14 h-14
            bg-gradient-to-r from-blue-600 to-blue-700
            hover:from-blue-700 hover:to-blue-800
            text-white
            rounded-full
            shadow-lg hover:shadow-xl
            transition-all duration-300 ease-in-out
            transform hover:scale-110
            flex items-center justify-center
            group
            ${isScrolling ? 'animate-pulse' : ''}
          `}
          aria-label="Scroll to top"
        >
          {/* Arrow Icon */}
          <svg
            className={`
              w-6 h-6 transition-transform duration-300
              ${isScrolling ? 'animate-bounce' : 'group-hover:-translate-y-1'}
            `}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>

          {/* Ripple effect */}
          <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 origin-center"></div>

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-md scale-0 group-hover:scale-150 transition-transform duration-700"></div>
        </button>
      )}

      {/* Scroll progress indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-40">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 ease-out"
          style={{
            width: `${scrollProgress}%`,
          }}
        ></div>
      </div>
    </>
  );
}