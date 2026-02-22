'use client';

import { FC, useEffect, useState } from 'react';
import { LogoProps } from '@/types/header';

export const Logo: FC<LogoProps> = ({
  className = '',
  onClick,
  animated = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={`self-stretch inline-flex flex-col justify-center items-center gap-1 cursor-pointer select-none ${className}`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="SafeSend Logo - Click to go home"
    >
      <div className="gap-2 w-full relative items-center flex overflow-hidden">
        {/* Logo background with animations */}
        <div
          className={`h-12 w-12 left-0 top-0 bg-gradient-to-r from-cyan-500 to-blue-800 rounded-lg transition-all duration-500 ease-out ${
            animated && isHovered ? 'scale-110 rotate-3' : ''
          } ${
            animated && isMounted
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-4'
          }`}
        />

        {/* Logo text with staggered animation */}
        <div className="flex flex-col items-center h-full justify-center">
          <div
            className={`w-20 text-black font-bold text-lg leading-tight transition-all duration-500 ease-out ${
              animated && isHovered ? 'translate-x-1' : ''
            } ${
              animated && isMounted
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}
            style={{ transitionDelay: animated && isMounted ? '100ms' : '0ms' }}
          >
            Safe
          </div>
          <div
            className={`w-20 text-black font-bold text-lg leading-tight transition-all duration-500 ease-out ${
              animated && isHovered ? 'translate-x-1' : ''
            } ${
              animated && isMounted
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}
            style={{ transitionDelay: animated && isMounted ? '200ms' : '0ms' }}
          >
            Send
          </div>
        </div>

        {/* Animated gradient overlay for hover effect */}
        {animated && (
          <div
            className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition-opacity duration-500 ${
              isHovered ? 'opacity-20' : ''
            }`}
            style={{ transform: 'translateX(-100%)' }}
          />
        )}
      </div>
    </div>
  );
};
