import React from 'react';

interface JoyfitLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSlogan?: boolean;
  className?: string;
}

export const JoyfitLogo: React.FC<JoyfitLogoProps> = ({
  size = 'md',
  showText = true,
  showSlogan = false,
  className = ''
}) => {
  const getIconSize = () => {
    switch (size) {
      case 'sm': return 'w-8 h-8';
      case 'md': return 'w-11 h-11';
      case 'lg': return 'w-16 h-16';
      case 'xl': return 'w-24 h-24';
      default: return 'w-11 h-11';
    }
  };

  const getTitleSize = () => {
    switch (size) {
      case 'sm': return 'text-base sm:text-lg';
      case 'md': return 'text-xl sm:text-2xl';
      case 'lg': return 'text-2xl sm:text-3xl';
      case 'xl': return 'text-4xl sm:text-5xl';
      default: return 'text-xl sm:text-2xl';
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Dynamic Loang Màu: Green (Health) & Rose Pink (Heart) Combined Icon */}
      <div className={`relative ${getIconSize()} flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md transition-transform duration-300 hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Blended Green & Pink Gradient (Loang màu bắt mắt) */}
            <linearGradient id="joyhealthGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="45%" stopColor="#06B6D4" />
              <stop offset="75%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>

            <linearGradient id="leafGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            
            {/* Subtle multi-color glow filter */}
            <filter id="joyhealthGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#10B981" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* 1. Heart with blended emerald and rose pink */}
          <path
            d="M50 88.5 C25 72 10 54 10 35 C10 21.2 21.2 10 35 10 C42.8 10 49.5 13.8 50 19.5 C50.5 13.8 57.2 10 65 10 C78.8 10 90 21.2 90 35 C90 54 75 72 50 88.5 Z"
            fill="url(#joyhealthGrad)"
            filter="url(#joyhealthGlow)"
          />

          {/* 2. Healthy Sprout Leaf accent at top */}
          <path
            d="M50 20 C48 10 55 4 64 6 C64 14 58 19 50 20 Z"
            fill="url(#leafGrad)"
            opacity="0.9"
          />

          {/* 3. Stylized Human Figure (Head, Body & Outstretched Arms) nestled inside the Heart */}
          {/* Head */}
          <circle cx="50" cy="35" r="7.5" fill="#FFFFFF" />

          {/* Torso & Dynamic Arms */}
          <path
            d="M50 46 C41 46 32 50 28 55 C26.8 56.5 28.5 58.5 30.2 57.5 C34.5 55 41 52.5 50 52.5 C59 52.5 65.5 55 69.8 57.5 C71.5 58.5 73.2 56.5 72 55 C68 50 59 46 50 46 Z"
            fill="#FFFFFF"
          />

          {/* Torso & Base */}
          <path
            d="M45.5 52 C45.5 52 44.5 68 42 73 C41 75 44 76 45.5 74.5 C47.5 72.5 49 67 50 63 C51 67 52.5 72.5 54.5 74.5 C56 76 59 75 58 73 C55.5 68 54.5 52 54.5 52 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-black tracking-tight text-white ${getTitleSize()}`}>
              JOY<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-rose-400">HEALTH</span>{' '}
              <span className="text-rose-400 font-extrabold text-sm sm:text-base px-2 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/30">360</span>
            </span>
          </div>

          {showSlogan && (
            <p className="text-xs sm:text-sm font-semibold text-emerald-300 italic tracking-tight line-clamp-1">
              “Một thay đổi nhỏ hôm nay - Thói quen tốt của ngày mai”
            </p>
          )}
        </div>
      )}
    </div>
  );
};
