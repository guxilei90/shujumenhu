import React from 'react';

export const AISmartIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[250px] drop-shadow-md">
        <defs>
          <linearGradient id="ai_bg_glass" x1="0" y1="0" x2="200" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EFF8FF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="robot_head" x1="0" y1="0" x2="80" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <filter id="ai_shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#1E40AF" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient Shadow Floor */}
        <ellipse cx="160" cy="225" rx="110" ry="20" fill="#2563EB" fillOpacity="0.1" filter="blur(10px)" />

        {/* Background Dashboard Card */}
        <g filter="url(#ai_shadow)" transform="translate(30, 40)">
          <rect x="0" y="0" width="180" height="130" rx="14" fill="url(#ai_bg_glass)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="15" cy="14" r="3" fill="#60A5FA" />
          <circle cx="25" cy="14" r="3" fill="#93C5FD" />
          <circle cx="35" cy="14" r="3" fill="#BFDBFE" />
          <rect x="20" y="32" width="140" height="8" rx="4" fill="#DBEAFE" />
          <rect x="20" y="48" width="90" height="6" rx="3" fill="#EFF6FF" />

          {/* Line Chart */}
          <path d="M 20 100 Q 50 65, 80 85 T 140 70 T 160 75" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Foreground 3D AI Robot Head Assistant */}
        <g filter="url(#ai_shadow)" transform="translate(180, 100)">
          {/* Outer Robot Body/Base */}
          <rect x="0" y="20" width="90" height="65" rx="18" fill="url(#robot_head)" stroke="#93C5FD" strokeWidth="2" />

          {/* Ears */}
          <rect x="-8" y="40" width="8" height="20" rx="4" fill="#2563EB" />
          <rect x="90" y="40" width="8" height="20" rx="4" fill="#2563EB" />

          {/* Visor Screen */}
          <rect x="12" y="32" width="66" height="40" rx="12" fill="#0F172A" />

          {/* Glowing Robot Eyes */}
          <ellipse cx="32" cy="52" rx="7" ry="9" fill="#38BDF8" />
          <ellipse cx="58" cy="52" rx="7" ry="9" fill="#38BDF8" />
          <circle cx="34" cy="49" r="2.5" fill="#FFFFFF" />
          <circle cx="60" cy="49" r="2.5" fill="#FFFFFF" />

          {/* Antenna */}
          <line x1="45" y1="20" x2="45" y2="8" stroke="#3B82F6" strokeWidth="3" />
          <circle cx="45" cy="6" r="4" fill="#38BDF8" />
        </g>

        {/* AI Sparkle Stars */}
        <path d="M 120 30 L 122 36 L 128 38 L 122 40 L 120 46 L 118 40 L 112 38 L 118 36 Z" fill="#60A5FA" />
        <path d="M 270 70 L 271.5 75 L 276.5 76.5 L 271.5 78 L 270 83 L 268.5 78 L 263.5 76.5 L 268.5 75 Z" fill="#38BDF8" />
      </svg>
    </div>
  );
};
