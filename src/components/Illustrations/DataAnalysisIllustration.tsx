import React from 'react';

export const DataAnalysisIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[250px] drop-shadow-md">
        <defs>
          <linearGradient id="da_bg_glass" x1="0" y1="0" x2="200" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F3F7FF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="da_pie_green" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#43E99D" />
            <stop offset="100%" stopColor="#25B573" />
          </linearGradient>
          <linearGradient id="da_pie_blue1" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3C82FF" />
            <stop offset="100%" stopColor="#2253F5" />
          </linearGradient>
          <linearGradient id="da_pie_blue2" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6DA0FF" />
            <stop offset="100%" stopColor="#3B73FF" />
          </linearGradient>
          <filter id="da_shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#234BB3" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient shadow */}
        <ellipse cx="160" cy="225" rx="110" ry="20" fill="#2E62F0" fillOpacity="0.1" filter="blur(10px)" />

        {/* Back window */}
        <g filter="url(#da_shadow)" transform="translate(30, 30)">
          <rect x="0" y="0" width="180" height="130" rx="12" fill="url(#da_bg_glass)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="15" cy="14" r="3" fill="#FF6B6B" />
          <circle cx="25" cy="14" r="3" fill="#FFC043" />
          <circle cx="35" cy="14" r="3" fill="#34C77B" />
          <rect x="20" y="32" width="140" height="10" rx="4" fill="#E8F1FF" />
          <rect x="20" y="52" width="80" height="8" rx="3" fill="#F0F5FE" />
          {/* Bar chart inside back window */}
          <rect x="20" y="80" width="10" height="35" rx="2" fill="#3D7BFF" />
          <rect x="36" y="90" width="10" height="25" rx="2" fill="#6EA2FF" />
          <rect x="52" y="70" width="10" height="45" rx="2" fill="#3D7BFF" />
        </g>

        {/* Main Donut Chart Glass Window (Foreground) */}
        <g filter="url(#da_shadow)" transform="translate(80, 80)">
          <rect x="0" y="0" width="160" height="120" rx="14" fill="#FFFFFF" stroke="#F0F5FF" strokeWidth="2" />
          <circle cx="14" cy="14" r="3" fill="#3D7BFF" />
          <rect x="24" y="11" width="30" height="6" rx="3" fill="#E8F1FF" />

          {/* Donut Chart */}
          <g transform="translate(75, 70)">
            <path d="M 0 0 L -30 -15 A 35 35 0 0 1 20 -28 Z" fill="url(#da_pie_green)" />
            <path d="M 0 0 L 20 -28 A 35 35 0 0 1 32 10 Z" fill="url(#da_pie_blue1)" />
            <path d="M 0 0 L 32 10 A 35 35 0 0 1 -30 -15 Z" fill="url(#da_pie_blue2)" />
            <circle cx="0" cy="-6" r="16" fill="#FFFFFF" />
          </g>
        </g>

        {/* Floating Side Card */}
        <g filter="url(#da_shadow)" transform="translate(175, 78)">
          <rect x="0" y="0" width="88" height="60" rx="10" fill="#FFFFFF" stroke="#EBF2FF" strokeWidth="1" />
          <circle cx="16" cy="20" r="5" fill="none" stroke="#3D7BFF" strokeWidth="2.5" />
          <rect x="28" y="17" width="46" height="6" rx="3" fill="#DDE9FF" />
          <circle cx="16" cy="40" r="5" fill="none" stroke="#3D7BFF" strokeWidth="2.5" />
          <rect x="28" y="37" width="46" height="6" rx="3" fill="#EBF2FF" />
        </g>

        {/* Spheres */}
        <circle cx="55" cy="100" r="6" fill="#3D7BFF" />
        <circle cx="80" cy="140" r="4" fill="#FFB743" />
      </svg>
    </div>
  );
};
