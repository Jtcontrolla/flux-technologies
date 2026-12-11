import { useId } from 'react';

/**
 * Vector rebuild of the Flux "F" ribbon mark.
 * variant="color"  -> cobalt ribbon (for light surfaces)
 * variant="mono"   -> white ribbon with ice fold (for cobalt / dark surfaces)
 * The three parts are exposed with data attributes so GSAP can animate them.
 */
export default function FluxMark({ variant = 'color', className = '', title = 'Flux Creative Technologies', ...rest }) {
  const id = useId().replace(/:/g, '');
  const mono = variant === 'mono';
  const top = mono ? ['#FFFFFF', '#F4F6FF'] : ['#1E46DE', '#1B44D9'];
  const stem = mono ? ['#F7F8FF', '#C3CEF5'] : ['#1B44D9', '#0D1C66'];
  const fold = mono ? ['#B4C2F0', '#F3F5FF'] : ['#0C1A5E', '#1B44D9'];

  return (
    <svg
      viewBox="250 270 1440 1400"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <defs>
        <linearGradient id={`t${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={top[0]} />
          <stop offset="1" stopColor={top[1]} />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={stem[0]} />
          <stop offset="1" stopColor={stem[1]} />
        </linearGradient>
        <linearGradient id={`f${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={fold[0]} />
          <stop offset="1" stopColor={fold[1]} />
        </linearGradient>
      </defs>
      <g data-part="top">
        <path
          data-mark="top"
          fill={`url(#t${id})`}
          d="M263 582 L408 330 Q431 290 480 290 L1668 290 L1523 545 Q1500 582 1455 582 Z"
        />
      </g>
      <g data-part="stem">
        <path
          data-mark="stem"
          fill={`url(#s${id})`}
          d="M810 677 C650 677 530 800 530 960 Q530 1040 566 1102 L882 1650 L1022 1392 Q1046 1345 1018 1298 L835 975 Q800 920 800 860 C800 760 880 677 980 677 Z"
        />
      </g>
      <g data-part="fold">
        <path
          data-mark="fold"
          fill={`url(#f${id})`}
          d="M980 677 L1446 677 L1306 925 Q1281 970 1226 970 L835 970 Q800 920 800 860 C800 760 880 677 980 677 Z"
        />
      </g>
    </svg>
  );
}
