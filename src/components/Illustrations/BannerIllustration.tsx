import React from 'react';

export const BannerIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 520 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[280px] drop-shadow-xl">
        <defs>
          {/* Main Podium Base Gradient */}
          <linearGradient id="podium_top" x1="160" y1="180" x2="380" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DDE8FF" />
          </linearGradient>
          <linearGradient id="podium_side" x1="260" y1="210" x2="260" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CADCFF" />
            <stop offset="100%" stopColor="#87B1FF" />
          </linearGradient>

          {/* Window Glass Gradient */}
          <linearGradient id="glass_bg" x1="0" y1="0" x2="300" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F2F6FF" stopOpacity="0.85" />
          </linearGradient>

          {/* Donut Chart Gradients */}
          <linearGradient id="donut_cyan" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3CD98F" />
            <stop offset="100%" stopColor="#25B873" />
          </linearGradient>
          <linearGradient id="donut_blue1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4184FF" />
            <stop offset="100%" stopColor="#2152FF" />
          </linearGradient>
          <linearGradient id="donut_blue2" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7EAEFF" />
            <stop offset="100%" stopColor="#407BFF" />
          </linearGradient>

          {/* Button 3D Blue Gradient */}
          <linearGradient id="btn_3d" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3F7AFF" />
            <stop offset="100%" stopColor="#1B4EE3" />
          </linearGradient>

          {/* Soft Shadow */}
          <filter id="shadow_soft" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2B52B0" floodOpacity="0.12" />
          </filter>
          <filter id="shadow_float" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#264AA8" floodOpacity="0.2" />
          </filter>
        </defs>

        {/* Outer ambient glow */}
        <ellipse cx="360" cy="220" rx="140" ry="40" fill="#2E68F5" fillOpacity="0.12" filter="blur(20px)" />

        {/* Podium Base */}
        <g filter="url(#shadow_soft)">
          {/* Bottom Ellipse Rim */}
          <ellipse cx="360" cy="235" rx="130" ry="32" fill="url(#podium_side)" />
          <path d="M230 205 C230 220 288 235 360 235 C432 235 490 220 490 205 L490 220 C490 235 432 250 360 250 C288 250 230 235 230 220 Z" fill="url(#podium_side)" />
          {/* Top Ellipse Cap */}
          <ellipse cx="360" cy="205" rx="130" ry="32" fill="url(#podium_top)" />
          <ellipse cx="360" cy="205" rx="115" ry="26" fill="#F4F8FF" stroke="#FFFFFF" strokeWidth="2" />
        </g>

        {/* Background Glass Window 1 (Back Right) */}
        <g filter="url(#shadow_soft)" transform="translate(290, 25)">
          <rect x="0" y="0" width="180" height="130" rx="12" fill="url(#glass_bg)" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Window dots */}
          <circle cx="15" cy="14" r="3" fill="#FF7070" />
          <circle cx="25" cy="14" r="3" fill="#FFC745" />
          <circle cx="35" cy="14" r="3" fill="#47D18C" />
          {/* Header bar */}
          <line x1="10" y1="26" x2="170" y2="26" stroke="#E6EEFC" strokeWidth="1" />
          {/* Mini Bar charts */}
          <rect x="25" y="70" width="12" height="40" rx="3" fill="#3D7BFF" />
          <rect x="45" y="50" width="12" height="60" rx="3" fill="#699DFF" />
          <rect x="65" y="80" width="12" height="30" rx="3" fill="#88B4FF" />
          <rect x="85" y="40" width="12" height="70" rx="3" fill="#3D7BFF" />
          <rect x="105" y="60" width="12" height="50" rx="3" fill="#699DFF" />
        </g>

        {/* Background Glass Window 2 (Back Left) */}
        <g filter="url(#shadow_soft)" transform="translate(230, 50)">
          <rect x="0" y="0" width="130" height="90" rx="10" fill="url(#glass_bg)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.5" fill="#C5D9FF" />
          <circle cx="20" cy="12" r="2.5" fill="#C5D9FF" />
          <circle cx="28" cy="12" r="2.5" fill="#C5D9FF" />
          <line x1="10" y1="22" x2="120" y2="22" stroke="#EBF1FB" strokeWidth="1" />
          {/* Wavy line chart */}
          <path d="M15 60 Q 35 35, 55 55 T 95 40 T 115 50" fill="none" stroke="#3D7BFF" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Small Float Window (Far Left) */}
        <g filter="url(#shadow_float)" transform="translate(180, 95)">
          <rect x="0" y="0" width="60" height="45" rx="8" fill="#FFFFFF" stroke="#E1ECFF" strokeWidth="1" />
          <circle cx="22" cy="22.5" r="12" fill="none" stroke="#FF9D42" strokeWidth="5" />
          <circle cx="22" cy="22.5" r="12" fill="none" stroke="#3D7BFF" strokeWidth="5" strokeDasharray="30 50" />
        </g>

        {/* Main Foreground Glass Dashboard Window */}
        <g filter="url(#shadow_float)" transform="translate(245, 80)">
          <rect x="0" y="0" width="200" height="135" rx="16" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2" />
          {/* Window control bar */}
          <circle cx="18" cy="16" r="3.5" fill="#FF6B6B" />
          <circle cx="30" cy="16" r="3.5" fill="#FFC043" />
          <circle cx="42" cy="16" r="3.5" fill="#34C77B" />
          <line x1="12" y1="28" x2="188" y2="28" stroke="#F0F4FC" strokeWidth="1" />

          {/* Center 3D Pie / Donut Chart */}
          <g transform="translate(85, 82)">
            {/* Donut Slices */}
            <path d="M 0 0 L -30 -20 A 36 36 0 0 1 20 -32 Z" fill="url(#donut_cyan)" />
            <path d="M 0 0 L 20 -32 A 36 36 0 0 1 35 10 Z" fill="url(#donut_blue1)" />
            <path d="M 0 0 L 35 10 A 36 36 0 0 1 -30 -20 Z" fill="url(#donut_blue2)" />
            {/* Donut Center Hole */}
            <circle cx="0" cy="-8" r="16" fill="#FFFFFF" />
          </g>

          {/* Left list bars */}
          <rect x="18" y="45" width="30" height="6" rx="3" fill="#D2E2FF" />
          <rect x="18" y="57" width="22" height="6" rx="3" fill="#E8F0FF" />
          <rect x="18" y="69" width="26" height="6" rx="3" fill="#E8F0FF" />

          {/* Right stat box */}
          <rect x="140" y="45" width="45" height="30" rx="6" fill="#F4F8FF" />
          <rect x="146" y="52" width="22" height="5" rx="2.5" fill="#3D7BFF" />
          <rect x="146" y="62" width="32" height="4" rx="2" fill="#C5D9FF" />
        </g>

        {/* Small Float Window (Right foreground) */}
        <g filter="url(#shadow_float)" transform="translate(405, 130)">
          <rect x="0" y="0" width="55" height="42" rx="8" fill="#FFFFFF" stroke="#E6EFFF" strokeWidth="1" />
          <rect x="8" y="8" width="18" height="12" rx="3" fill="#3D7BFF" />
          <rect x="8" y="24" width="38" height="4" rx="2" fill="#E0EBFF" />
          <rect x="8" y="31" width="26" height="4" rx="2" fill="#E0EBFF" />
        </g>

        {/* Floating 3D Blue Action Button with Arrow Icon */}
        <g filter="url(#shadow_float)" transform="translate(425, 90)">
          <rect x="0" y="0" width="52" height="52" rx="14" fill="url(#btn_3d)" stroke="#81B2FF" strokeWidth="1.5" />
          {/* Double Arrow chevron upward */}
          <path d="M19 32L26 25L33 32" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 25L26 18L33 25" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Sparkling stars / sparkles */}
        <g opacity="0.8">
          <path d="M130 40 L132 46 L138 48 L132 50 L130 56 L128 50 L122 48 L128 46 Z" fill="#FFFFFF" />
          <path d="M480 30 L481.5 35 L486.5 36.5 L481.5 38 L480 43 L478.5 38 L473.5 36.5 L478.5 35 Z" fill="#9CBDFF" />
          <path d="M220 230 L221.5 234 L225.5 235.5 L221.5 237 L220 241 L218.5 237 L214.5 235.5 L218.5 234 Z" fill="#699DFF" />
        </g>
      </svg>
    </div>
  );
};
