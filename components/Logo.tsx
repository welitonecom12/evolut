import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-label="Evolut Logo"
      >
        {/* Bracket Frame - Adapts to theme (Dark in Light Mode, White in Dark Mode) */}
        <path
          d="M45 5H10C7.23858 5 5 7.23858 5 10V50C5 52.7614 7.23858 55 10 55H45"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-900 dark:text-white transition-colors duration-300"
        />
        
        {/* Top Bar - Dark Blue */}
        <path 
          d="M15 15H45C46.1046 15 47 15.8954 47 17V20C47 21.1046 46.1046 22 45 22H15C13.8954 22 13 21.1046 13 20V17C13 15.8954 13.8954 15 15 15Z" 
          fill="#1e3a8a" // Blue 900
        />
        
        {/* Middle Bar - Primary Blue */}
        <path 
          d="M15 28H40C41.1046 28 42 28.8954 42 30V33C42 34.1046 41.1046 35 40 35H15C13.8954 35 13 34.1046 13 33V30C13 28.8954 13.8954 28 15 28Z" 
          fill="#2563eb" // Blue 600
        />
        
        {/* Bottom Bar - Cyan/Light Blue */}
        <path 
          d="M15 41H48C49.1046 41 50 41.8954 50 43V46C50 47.1046 49.1046 48 48 48H15C13.8954 48 13 47.1046 13 46V43C13 41.8954 13.8954 41 15 41Z" 
          fill="#06b6d4" // Cyan 500
        />
      </svg>

      {showText && (
        <span className="font-black text-3xl tracking-wider text-slate-900 dark:text-white transition-colors duration-300">
          EVOLUT
        </span>
      )}
    </div>
  );
}
