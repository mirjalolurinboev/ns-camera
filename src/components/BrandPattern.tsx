import { useId } from 'react';

interface BrandPatternProps {
  className?: string;
  tone?: 'on-navy' | 'on-light';
}

export function BrandPattern({ className = '', tone = 'on-navy' }: BrandPatternProps) {
  const patternId = useId();
  const barFill = tone === 'on-navy' ? '#FFFFFF' : '#0E1E42';

  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <polygon points="0,0 28,0 20,14 -8,14" fill={barFill} />
            <polygon points="48,0 76,0 68,14 40,14" fill={barFill} />
            <polygon points="-8,16 20,16 28,30 0,30" fill={barFill} />
            <polygon points="40,16 68,16 76,30 48,30" fill={barFill} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
