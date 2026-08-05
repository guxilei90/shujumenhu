import React from 'react';

export const CoreBusinessIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[250px] drop-shadow-md">
        <defs>
          <linearGradient id="biz_glass" x1="0" y1="0" x2="200" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F6F4FF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="purple_bar" x1="0" y1="0" x2="20" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#AD95FF" />
            <stop offset="100%" stopColor="#7647FF" />
          </linearGradient>
          <linearGradient id="pie_blue_3d" x1="0" y1="0" x2="60" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3C81FF" />
            <stop offset="100%" stopColor="#1C51E2" />
          </linearGradient>
          <filter id="biz_shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#412BB0" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient shadow floor */}
        <ellipse cx="160" cy="225" rx="120" ry="20" fill="#6A3DF0" fillOpacity="0.1" filter="blur(10px)" />

        {/* Background Glass Sheets */}
        <path d="M 180 80 Q 280 120, 310 180 T 260 220" fill="none" stroke="#E3DCFF" strokeWidth="2" strokeDasharray="4 4" />

        {/* Card Window (Foreground Left) */}
        <g filter="url(#biz_shadow)" transform="translate(30, 70)">
          <rect x="0" y="0" width="200" height="130" rx="14" fill="url(#biz_glass)" stroke="#FFFFFF" strokeWidth="2" />

          {/* Row 1 Item */}
          <rect x="15" y="15" width="170" height="42" rx="8" fill="#FFFFFF" />
          <rect x="23" y="21" width="30" height="30" rx="6" fill="#E8F8F0" />
          <path d="M 33 28 H 43 V 44 H 33 Z" stroke="#32B877" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 35 32 H 41 M 35 36 H 41 M 35 40 H 39" stroke="#32B877" strokeWidth="1.5" />
          <rect x="62" y="24" width="70" height="8" rx="4" fill="#EBEAFA" />
          <rect x="62" y="38" width="105" height="6" rx="3" fill="#F4F3FC" />

          {/* Row 2 Item */}
          <rect x="15" y="68" width="170" height="42" rx="8" fill="#FFFFFF" />
          <rect x="23" y="74" width="30" height="30" rx="6" fill="#EEF3FF" />
          <circle cx="38" cy="89" r="8" stroke="#3D7BFF" strokeWidth="1.5" />
          <path d="M 34 92 L 38 86 L 42 89" stroke="#3D7BFF" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="62" y="77" width="85" height="8" rx="4" fill="#EBEAFA" />
          <rect x="62" y="91" width="105" height="6" rx="3" fill="#F4F3FC" />
        </g>

        {/* 3D Purple Column Bars */}
        <g filter="url(#biz_shadow)" transform="translate(235, 120)">
          <rect x="0" y="40" width="18" height="45" rx="3" fill="url(#purple_bar)" />
          <rect x="22" y="20" width="18" height="65" rx="3" fill="url(#purple_bar)" />
          <rect x="44" y="0" width="18" height="85" rx="3" fill="url(#purple_bar)" />
        </g>

        {/* 3D Pie Chart Floor */}
        <g filter="url(#biz_shadow)" transform="translate(195, 170)">
          <ellipse cx="30" cy="18" rx="30" ry="15" fill="url(#pie_blue_3d)" />
          <path d="M 0 18 C 0 30, 60 30, 60 18 L 60 24 C 60 36, 0 36, 0 24 Z" fill="#1842B8" />
          <path d="M 30 18 L 60 18 A 30 15 0 0 1 30 33 Z" fill="#32C2FF" />
        </g>

        {/* Spheres */}
        <circle cx="285" cy="110" r="5" fill="#7647FF" />
      </svg>
    </div>
  );
};
