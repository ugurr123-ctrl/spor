import React from 'react';

export const EmptyProgramIllustration: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg viewBox="0 0 220 200" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cal-face" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F2E6DA" />
      </linearGradient>
      <linearGradient id="mat-roll" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#89B0AC" />
        <stop offset="100%" stopColor="#5D8480" />
      </linearGradient>
    </defs>
    {/* Soft peach blob */}
    <path
      d="M42 146 C26 112, 54 50, 114 48 C174 46, 198 104, 178 148 C160 180, 58 176, 42 146 Z"
      fill="#F9EAE4"
    />
    {/* Accent rays */}
    <path d="M44 54 L34 40 M58 44 L54 28 M34 68 L20 62" stroke="#E06D3B" strokeWidth="4" strokeLinecap="round" />

    {/* 3D Calendar */}
    <g transform="translate(88, 52) rotate(6)">
      <rect x="0" y="10" width="84" height="90" rx="14" fill="url(#cal-face)" stroke="#E3D2C3" strokeWidth="2" />
      <rect x="0" y="10" width="84" height="22" rx="10" fill="#E6CDB9" />
      {/* Rings */}
      <rect x="16" y="2" width="7" height="16" rx="3.5" fill="#C88A65" />
      <rect x="38" y="2" width="7" height="16" rx="3.5" fill="#C88A65" />
      <rect x="60" y="2" width="7" height="16" rx="3.5" fill="#C88A65" />
      {/* Grid slots */}
      <rect x="14" y="42" width="16" height="14" rx="4" fill="#F2E5D9" />
      <rect x="35" y="42" width="16" height="14" rx="4" fill="#F2E5D9" />
      <rect x="56" y="42" width="16" height="14" rx="4" fill="#E06D3B" />
      <path d="M60 49 L63 52 L69 46" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      <rect x="14" y="62" width="16" height="14" rx="4" fill="#E06D3B" />
      <path d="M18 69 L21 72 L27 66" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="35" y="62" width="16" height="14" rx="4" fill="#F2E5D9" />
      <rect x="56" y="62" width="16" height="14" rx="4" fill="#F2E5D9" />

      <rect x="14" y="82" width="16" height="12" rx="4" fill="#F2E5D9" />
      <rect x="35" y="82" width="16" height="12" rx="4" fill="#E06D3B" />
      <path d="M39 88 L42 91 L47 85" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="56" y="82" width="16" height="12" rx="4" fill="#F2E5D9" />
    </g>

    {/* Rolled Yoga Mat */}
    <g transform="translate(36, 126) rotate(-10)">
      <ellipse cx="74" cy="28" rx="46" ry="7" fill="#2D1E18" opacity="0.1" />
      <rect x="10" y="6" width="84" height="28" rx="14" fill="url(#mat-roll)" />
      <ellipse cx="92" cy="20" rx="10" ry="14" fill="#A6C8C4" />
      <ellipse cx="92" cy="20" rx="5.5" ry="8" fill="#527470" />
    </g>
  </svg>
);

export const EmptyProgressIllustration: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg viewBox="0 0 220 200" className={className} aria-hidden="true">
    <path
      d="M42 146 C24 112, 54 46, 114 44 C174 42, 198 102, 178 148 C160 180, 58 176, 42 146 Z"
      fill="#F9EAE4"
    />
    <path d="M48 56 L36 42 M62 46 L58 30 M36 72 L22 66" stroke="#E06D3B" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(64, 48) rotate(-4)">
      <rect x="0" y="10" width="96" height="100" rx="16" fill="#FFFFFF" stroke="#E3D2C3" strokeWidth="2" />
      <rect x="0" y="10" width="96" height="22" rx="10" fill="#E6CDB9" />
      <rect x="16" y="2" width="8" height="16" rx="4" fill="#C88A65" />
      <rect x="36" y="2" width="8" height="16" rx="4" fill="#C88A65" />
      <rect x="56" y="2" width="8" height="16" rx="4" fill="#C88A65" />
      <rect x="76" y="2" width="8" height="16" rx="4" fill="#C88A65" />
      {/* Mini bars */}
      <rect x="16" y="44" width="18" height="14" rx="4" fill="#F2E5D9" />
      <rect x="40" y="44" width="18" height="14" rx="4" fill="#F2E5D9" />
      <rect x="64" y="44" width="18" height="14" rx="4" fill="#F2E5D9" />
      <rect x="16" y="64" width="18" height="14" rx="4" fill="#F2E5D9" />
      <rect x="40" y="84" width="10" height="14" rx="3" fill="#E06D3B" />
      <rect x="54" y="76" width="10" height="22" rx="3" fill="#E06D3B" />
      <rect x="68" y="66" width="10" height="32" rx="3" fill="#C85A32" />
    </g>
  </svg>
);

export const EmptySearchIllustration: React.FC<{ className?: string }> = ({ className = 'w-40 h-36' }) => (
  <svg viewBox="0 0 220 180" className={className} aria-hidden="true">
    <path
      d="M42 138 C28 112, 46 66, 98 60 C150 54, 186 92, 174 134 C164 152, 54 152, 42 138 Z"
      fill="#F9EAE4"
    />
    <path d="M148 44 L158 30 M164 56 L178 48 M170 72 L184 72" stroke="#E06D3B" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(76, 46)">
      <path d="M58 64 L88 94" stroke="#B67651" strokeWidth="14" strokeLinecap="round" />
      <circle cx="38" cy="40" r="32" fill="#FFFFFF" fillOpacity="0.82" stroke="#D19874" strokeWidth="8" />
      <path d="M22 28 A18 18 0 0 1 42 20" stroke="#F9EAE4" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  </svg>
);

export const CompletionBadgeIllustration: React.FC<{ partial?: boolean; className?: string }> = ({
  partial = false,
  className = 'w-full h-36',
}) => (
  <svg viewBox="0 0 320 140" className={className} aria-hidden="true">
    <path d="M0 140 Q160 10 320 140 Z" fill="#E3EEEC" />
    <g transform="translate(160, 62)">
      <path d="M-42 -16 L-56 -24 M-32 -34 L-40 -46 M42 -16 L56 -24 M32 -34 L40 -46" stroke="#E06D3B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="0" r="32" fill="#FFFFFF" />
      <circle cx="0" cy="0" r="24" fill={partial ? '#E06D3B' : '#C85A32'} />
      <path
        d="M-9 1 L-2 8 L10 -6"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  </svg>
);
