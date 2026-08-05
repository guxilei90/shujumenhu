import React from 'react';

interface LogoProps {
  type: string;
  className?: string;
  size?: number;
}

export const SystemLogo: React.FC<LogoProps> = ({ type, size = 36, className = '' }) => {
  const width = size;
  const height = size;

  switch (type) {
    case 'orangeF':
      // Fanruan Orange Logo
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orangeF_grad)" />
          <path d="M14 12H26V16H18V20H24V24H18V28H14V12Z" fill="white" />
          <defs>
            <linearGradient id="orangeF_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFB37C" />
              <stop stopColor="#FF7A38" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'blueF':
      // Fanruan Blue Logo
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#blueF_grad)" />
          <path d="M14 12H26V16H18V20H24V24H18V28H14V12Z" fill="white" />
          <defs>
            <linearGradient id="blueF_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7DA8FF" />
              <stop stopColor="#3866F2" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'blueChart':
      // Financial Management Chart Icon
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#blueChart_grad)" />
          <path d="M12 26L18 20L22 24L28 15" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 15H28V19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <defs>
            <linearGradient id="blueChart_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#85B2FF" />
              <stop stopColor="#4A7AFF" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'greenAudit':
      // Audit System Icon
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#greenAudit_grad)" />
          <path d="M14 13H26C27.1 13 28 13.9 28 15V25C28 26.1 27.1 27 26 27H14C12.9 27 12 26.1 12 25V15C12 13.9 12.9 13 14 13Z" stroke="white" strokeWidth="2" />
          <path d="M16 17H24M16 21H22M16 25H19" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="greenAudit_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8EE6BD" />
              <stop stopColor="#30B981" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'orangeCylinder':
      // FTP Cylinder / Pricing Icon
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orangeCyl_grad)" />
          <ellipse cx="20" cy="14" rx="8" ry="3" fill="#FFE5D3" stroke="white" strokeWidth="1.5" />
          <path d="M12 14V20C12 21.6569 15.5817 23 20 23C24.4183 23 28 21.6569 28 20V14" stroke="white" strokeWidth="1.5" />
          <path d="M12 20V26C12 27.6569 15.5817 29 20 29C24.4183 29 28 27.6569 28 26V20" stroke="white" strokeWidth="1.5" />
          <defs>
            <linearGradient id="orangeCyl_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC58D" />
              <stop stopColor="#FF833B" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'blueBox':
      // NetEase BigData / Asset Portal Icon
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#blueBox_grad)" />
          <path d="M20 12L28 16.5V25.5L20 30L12 25.5V16.5L20 12Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 16.5L20 21L28 16.5" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 21V30" stroke="white" strokeWidth="2" />
          <defs>
            <linearGradient id="blueBox_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6C9BFF" />
              <stop stopColor="#2A56E6" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'orangeCockpit':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orgCockpit_grad)" />
          <circle cx="20" cy="20" r="9" stroke="white" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M20 20L24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="2" fill="white" />
          <defs>
            <linearGradient id="orgCockpit_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC38B" />
              <stop stopColor="#FF7931" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'purpleCircle':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#purp_grad)" />
          <circle cx="20" cy="20" r="7" stroke="white" strokeWidth="2.5" />
          <path d="M20 13V20H25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="purp_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C49BFF" />
              <stop stopColor="#8146FF" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'greenDoc':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#grDoc_grad)" />
          <path d="M14 12H22L26 16V28H14V12Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 20H22M18 24H22" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="grDoc_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#95ECC0" />
              <stop stopColor="#28BA77" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'blueServer':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#blueSrv_grad)" />
          <rect x="13" y="13" width="14" height="6" rx="2" stroke="white" strokeWidth="2" />
          <rect x="13" y="21" width="14" height="6" rx="2" stroke="white" strokeWidth="2" />
          <circle cx="16" cy="16" r="1" fill="white" />
          <circle cx="16" cy="24" r="1" fill="white" />
          <defs>
            <linearGradient id="blueSrv_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7EADFF" />
              <stop stopColor="#3161F2" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'orangeVote':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orgVote_grad)" />
          <path d="M14 26V18L20 13L26 18V26H14Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 26V20H22V26" stroke="white" strokeWidth="2" />
          <defs>
            <linearGradient id="orgVote_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC896" />
              <stop stopColor="#FF7D37" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'orangeAdviser':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orgAdv_grad)" />
          <circle cx="20" cy="16" r="4" stroke="white" strokeWidth="2" />
          <path d="M13 27C13 23.5 16 22 20 22C24 22 27 23.5 27 27" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="orgAdv_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFCA93" />
              <stop stopColor="#FF813A" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'greenAi':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#grAi_grad)" />
          <rect x="12" y="14" width="16" height="12" rx="3" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2" />
          <circle cx="17" cy="19" r="1.5" fill="white" />
          <circle cx="23" cy="19" r="1.5" fill="white" />
          <path d="M17 23H23" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M20 10V14" stroke="white" strokeWidth="2" />
          <defs>
            <linearGradient id="grAi_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8BEBBD" />
              <stop stopColor="#2BB879" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'purpleDoc':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#pDoc_grad)" />
          <path d="M15 13H25C26.1 13 27 13.9 27 15V25C27 26.1 26.1 27 25 27H15C13.9 27 13 26.1 13 25V15C13 13.9 13.9 13 15 13Z" stroke="white" strokeWidth="2" />
          <path d="M17 18H23M17 22H21" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="pDoc_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CAA3FF" />
              <stop stopColor="#8348FF" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'greenPush':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#grPush_grad)" />
          <path d="M20 12V20M20 20L16 16M20 20L24 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 25C15 27 25 27 27 25" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="grPush_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#92EDBF" />
              <stop stopColor="#2EBB7D" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'orangeUser':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#orgUser_grad)" />
          <circle cx="20" cy="15" r="4.5" stroke="white" strokeWidth="2" />
          <path d="M12 27C12 23.2 15.6 21.5 20 21.5C24.4 21.5 28 23.2 28 27" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="orgUser_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC785" />
              <stop stopColor="#FF7626" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'blueShield':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#blueShield_grad)" />
          <path d="M20 12L27 15V21C27 25.5 24 28.5 20 30C16 28.5 13 25.5 13 21V15L20 12Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 20.5L20 22.5L23.5 18.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <defs>
            <linearGradient id="blueShield_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7DA8FF" />
              <stop stopColor="#2555E8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'purpleAlert':
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="url(#pAlert_grad)" />
          <path d="M20 13L28 27H12L20 13Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 19V22" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="25" r="1" fill="white" />
          <defs>
            <linearGradient id="pAlert_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CCA8FF" />
              <stop stopColor="#854CFF" />
            </linearGradient>
          </defs>
        </svg>
      );

    default:
      return (
        <svg width={width} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="40" height="40" rx="10" fill="#3866F2" />
          <circle cx="20" cy="20" r="8" fill="white" />
        </svg>
      );
  }
};
