import React from 'react';

export const DataAssetsIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[250px] drop-shadow-md">
        <defs>
          <linearGradient id="asset_glass" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F4F8FF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="cyl_top" x1="0" y1="0" x2="80" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E4EEFF" />
          </linearGradient>
          <linearGradient id="cyl_body" x1="0" y1="0" x2="0" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D2E3FF" />
          </linearGradient>
          <linearGradient id="bar_3d_1" x1="0" y1="0" x2="20" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#87B3FF" />
            <stop offset="100%" stopColor="#3167F5" />
          </linearGradient>
          <filter id="asset_shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#224BB0" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient shadow floor */}
        <ellipse cx="160" cy="220" rx="120" ry="22" fill="#2E62F0" fillOpacity="0.12" filter="blur(10px)" />

        {/* Orbital rings behind */}
        <ellipse cx="160" cy="160" rx="130" ry="45" fill="none" stroke="#D6E4FF" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Top Floating Donut Window */}
        <g filter="url(#asset_shadow)" transform="translate(150, 20)">
          <rect x="0" y="0" width="110" height="70" rx="10" fill="url(#asset_glass)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="25" cy="35" r="14" fill="none" stroke="#3D7BFF" strokeWidth="6" />
          <circle cx="25" cy="35" r="14" fill="none" stroke="#85B2FF" strokeWidth="6" strokeDasharray="30 50" />
          <rect x="50" y="24" width="45" height="5" rx="2.5" fill="#DDE8FF" />
          <rect x="50" y="35" width="35" height="5" rx="2.5" fill="#EEF4FF" />
          <rect x="50" y="46" width="28" height="5" rx="2.5" fill="#EEF4FF" />
        </g>

        {/* Center 3D Database Cylinder */}
        <g filter="url(#asset_shadow)" transform="translate(120, 115)">
          {/* Cylinder Base */}
          <path d="M 0 20 L 0 80 C 0 95, 80 95, 80 80 L 80 20 Z" fill="url(#cyl_body)" stroke="#FFFFFF" strokeWidth="1" />
          {/* Blue Accent Ring 1 */}
          <path d="M 0 35 C 0 45, 80 45, 80 35 C 80 45, 80 50, 80 50 C 80 60, 0 60, 0 50 Z" fill="#2F66F6" />
          {/* Blue Accent Ring 2 */}
          <path d="M 0 65 C 0 75, 80 75, 80 65 C 80 75, 80 80, 80 80 C 80 90, 0 90, 0 80 Z" fill="#2F66F6" />
          {/* Status dots */}
          <circle cx="12" cy="30" r="2" fill="#3D7BFF" />
          <circle cx="19" cy="30" r="2" fill="#3D7BFF" />
          <circle cx="26" cy="30" r="2" fill="#3D7BFF" />
          {/* Top Cap */}
          <ellipse cx="40" cy="20" rx="40" ry="12" fill="url(#cyl_top)" stroke="#FFFFFF" strokeWidth="2" />
        </g>

        {/* Left Floating Line Chart Window */}
        <g filter="url(#asset_shadow)" transform="translate(30, 135)">
          <rect x="0" y="0" width="100" height="70" rx="10" fill="#FFFFFF" stroke="#F0F5FF" strokeWidth="2" />
          <rect x="12" y="14" width="38" height="6" rx="3" fill="#E2EDFF" />
          <path d="M 15 50 Q 30 25, 45 42 T 75 30 T 85 35" fill="none" stroke="#2F66F6" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Right 3D Bar Columns */}
        <g filter="url(#asset_shadow)" transform="translate(235, 110)">
          <rect x="0" y="40" width="16" height="40" rx="3" fill="url(#bar_3d_1)" />
          <rect x="18" y="20" width="16" height="60" rx="3" fill="url(#bar_3d_1)" />
          <rect x="36" y="0" width="16" height="80" rx="3" fill="url(#bar_3d_1)" />
        </g>

        {/* Front Donut Piece Floor */}
        <g filter="url(#asset_shadow)" transform="translate(205, 175)">
          <ellipse cx="28" cy="18" rx="28" ry="14" fill="#3D7BFF" />
          <path d="M 0 18 C 0 28, 56 28, 56 18 L 56 26 C 56 36, 0 36, 0 26 Z" fill="#2150E2" />
          <ellipse cx="28" cy="18" rx="14" ry="7" fill="#E8F1FF" />
        </g>

        {/* Spheres */}
        <circle cx="85" cy="115" r="6" fill="#3D7BFF" />
        <circle cx="110" cy="135" r="4" fill="#FFB743" />
        <circle cx="295" cy="100" r="5" fill="#3D7BFF" />
      </svg>
    </div>
  );
};
