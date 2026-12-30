import React from 'react';

export function NexoraLogo({ variant = 'light', className = 'h-9', showTagline = false }) {
  const isDarkBg = variant === 'dark';
  const primary = isDarkBg ? '#FFFFFF' : '#172033';
  const accent = '#FF8A3D';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <path
          d="M6 11.4L12.8 20.5V32.5C12.8 33.33 12.13 34 11.3 34H7.5C6.67 34 6 33.33 6 32.5V11.4Z"
          fill={primary}
        />
        <path
          d="M34 28.6L27.2 19.5V7.5C27.2 6.67 27.87 6 28.7 6H32.5C33.33 6 34 6.67 34 7.5V28.6Z"
          fill={primary}
        />
        <path d="M6 6H13.4L34 34H26.6L6 6Z" fill={accent} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-[1.28rem] font-extrabold tracking-[0.12em]"
          style={{ color: primary }}
        >
          NEXORA
        </span>
        {showTagline && (
          <span
            className="mt-1 text-[0.625rem] font-medium tracking-[0.18em] uppercase"
            style={{ color: isDarkBg ? '#B6C0D2' : '#586375' }}
          >
            Technologies
          </span>
        )}
      </span>
    </span>
  );
}
