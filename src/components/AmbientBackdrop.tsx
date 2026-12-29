import { useId } from 'react';

export function TopAmbientGlow() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft top-left purple glow (#2b1a4e) */}
      <div
        className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full blur-[120px] opacity-85 md:h-[640px] md:w-[680px]"
        style={{ backgroundColor: '#2b1a4e' }}
      />
      {/* Soft top-right deep cyan glow (#0c2b40) */}
      <div
        className="absolute -top-24 -right-32 h-[440px] w-[440px] rounded-full blur-[120px] opacity-85 md:h-[620px] md:w-[660px]"
        style={{ backgroundColor: '#0c2b40' }}
      />
      {/* Discreet node-and-line constellation network */}
      <svg
        className="absolute inset-x-0 top-0 h-[780px] w-full opacity-35"
        viewBox="0 0 1440 780"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
      >
        <g stroke="#d0befd" strokeOpacity="0.22" strokeWidth="1">
          <line x1="120" y1="130" x2="290" y2="210" />
          <line x1="290" y1="210" x2="460" y2="120" />
          <line x1="290" y1="210" x2="220" y2="390" />
          <line x1="220" y1="390" x2="410" y2="470" />
          <line x1="1020" y1="110" x2="1190" y2="180" />
          <line x1="1190" y1="180" x2="1330" y2="95" />
          <line x1="1190" y1="180" x2="1260" y2="360" />
          <line x1="1260" y1="360" x2="1080" y2="430" />
          <line x1="1020" y1="110" x2="960" y2="290" />
          <line x1="960" y1="290" x2="1080" y2="430" />
          <line x1="120" y1="540" x2="220" y2="390" />
          <line x1="1260" y1="360" x2="1360" y2="540" />
        </g>
        <g fill="#d0befd" fillOpacity="0.45">
          <circle cx="120" cy="130" r="2.2" />
          <circle cx="290" cy="210" r="2.5" />
          <circle cx="460" cy="120" r="2" />
          <circle cx="220" cy="390" r="2.2" />
          <circle cx="410" cy="470" r="2" />
          <circle cx="120" cy="540" r="2" />
        </g>
        <g fill="#bde4fd" fillOpacity="0.48">
          <circle cx="1020" cy="110" r="2.2" />
          <circle cx="1190" cy="180" r="2.6" />
          <circle cx="1330" cy="95" r="2" />
          <circle cx="960" cy="290" r="2" />
          <circle cx="1260" cy="360" r="2.4" />
          <circle cx="1080" cy="430" r="2" />
          <circle cx="1360" cy="540" r="2" />
        </g>
      </svg>
    </div>
  );
}

interface PerspectiveGridProps {
  className?: string;
}

export function PerspectiveGrid({ className = '' }: PerspectiveGridProps) {
  const uid = useId().replace(/:/g, '');
  const vertId = `gridFadeVert-${uid}`;
  const horizId = `gridFadeHoriz-${uid}`;

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-44 md:h-56 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id={vertId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8c7ae5" stopOpacity="0" />
            <stop offset="45%" stopColor="#8c7ae5" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#d0befd" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={horizId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8c7ae5" stopOpacity="0" />
            <stop offset="20%" stopColor="#8c7ae5" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#d0befd" stopOpacity="0.42" />
            <stop offset="80%" stopColor="#8c7ae5" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8c7ae5" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal receding depth lines */}
        {[24, 48, 78, 114, 156, 202, 238].map((y, idx) => (
          <line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="1440"
            y2={y}
            stroke={`url(#${horizId})`}
            strokeOpacity={0.28 + idx * 0.1}
            strokeWidth="1"
          />
        ))}

        {/* Perspective converging rays from horizon center */}
        {[
          -1080, -840, -600, -360, -120, 120, 360, 600, 840, 1080, 1320, 1560,
          1800, 2040, 2280, 2520,
        ].map((bottomX) => (
          <line
            key={`v-${bottomX}`}
            x1={720 + (bottomX - 720) * 0.22}
            y1="12"
            x2={bottomX}
            y2="240"
            stroke={`url(#${vertId})`}
            strokeWidth="1"
          />
        ))}
      </svg>
      <div
        className="absolute inset-x-0 top-0 h-16"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,4,19,0.9) 0%, rgba(8,4,19,0) 100%)',
        }}
      />
    </div>
  );
}
