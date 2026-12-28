import React from 'react';

interface AhramLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Clean editorial wordmark and geometric pyramid emblem for Al-Ahram Gate
 * (بوابة الأهرام — تأسست سنة 1875).
 */
export const AhramLogo: React.FC<AhramLogoProps> = ({ variant = 'light', compact = false }) => {
  const isDark = variant === 'dark';
  const pyramidMain = isDark ? '#e2e8f0' : '#14263c';
  const pyramidSide = isDark ? '#94a3b8' : '#314b6e';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${compact ? 'gap-2.5' : ''}`}>
      <svg
        width={compact ? 40 : 58}
        height={compact ? 30 : 44}
        viewBox="0 0 64 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <line x1="2" y1="42" x2="62" y2="42" stroke="#b69049" strokeWidth="2" />
        <polygon points="48,14 60,40 36,40" fill={pyramidSide} opacity="0.72" />
        <polygon points="48,14 60,40 48,40" fill={pyramidMain} opacity="0.4" />
        <polygon points="28,4 49,40 7,40" fill={pyramidMain} />
        <polygon points="28,4 49,40 28,40" fill={pyramidSide} opacity="0.55" />
        <polygon points="15,24 25,40 5,40" fill="#c4161c" opacity="0.95" />
        <polygon points="15,24 25,40 15,40" fill="#8f0f14" opacity="0.65" />
        <polygon points="28,4 32,11 24,11" fill="#b69049" />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-extrabold tracking-tight text-[#c4161c] ${
              compact ? 'text-sm' : 'text-lg'
            }`}
          >
            بوابة
          </span>
          <span
            className={`font-display font-black tracking-tight leading-none ${
              isDark ? 'text-white' : 'text-[#14263c]'
            } ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}
          >
            الأهرام
          </span>
        </div>
        <span
          className={`font-semibold mt-1 tracking-wide ${
            isDark ? 'text-slate-300' : 'text-[#5a6470]'
          } ${compact ? 'text-[9px]' : 'text-[10px]'}`}
        >
          تأسست سنة 1875 • صحيفة مصر الأولى
        </span>
      </div>
    </div>
  );
};
