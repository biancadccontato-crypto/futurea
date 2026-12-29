import { useId } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandMarkProps {
  className?: string;
  symbolClassName?: string;
  showWordmark?: boolean;
}

export function BrandMark({
  className = '',
  symbolClassName = 'h-7 w-auto',
  showWordmark = true,
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const hT = `hT-${uid}`;
  const hS = `hS-${uid}`;
  const hM = `hM-${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 66 92"
        className={symbolClassName}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={hT}
            gradientUnits="userSpaceOnUse"
            x1="26"
            y1="0"
            x2="84"
            y2="20"
          >
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d0befd" />
          </linearGradient>
          <linearGradient
            id={hS}
            gradientUnits="userSpaceOnUse"
            x1="30"
            y1="10"
            x2="48"
            y2="94"
          >
            <stop offset="0" stopColor="#d0befd" />
            <stop offset="1" stopColor="#8c7ae5" />
          </linearGradient>
          <linearGradient
            id={hM}
            gradientUnits="userSpaceOnUse"
            x1="46"
            y1="40"
            x2="76"
            y2="62"
          >
            <stop offset="0" stopColor="#8c7ae5" />
            <stop offset="0.55" stopColor="#bde4fd" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <g transform="translate(-22 -4)">
          <path d="M26 8H84L68 27H45Z" fill={`url(#${hT})`} />
          <path d="M26 10.5L44 29V92L26 74Z" fill={`url(#${hS})`} />
          <path d="M47 43H77L61 62H47Z" fill={`url(#${hM})`} />
        </g>
      </svg>
      {showWordmark && (
        <span
          className="text-[22px] leading-none tracking-[-0.02em] text-white whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
        >
          {SITE_CONFIG.brandName}
        </span>
      )}
    </span>
  );
}
