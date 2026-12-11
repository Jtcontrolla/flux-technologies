export function ArrowRight({ className = 'w-4 h-4', ...p }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...p}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowUpRight({ className = 'w-4 h-4', ...p }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...p}>
      <path d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowLeft({ className = 'w-4 h-4', ...p }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...p}>
      <path d="M17 10H4M9 4.5 3.5 10 9 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function Check({ className = 'w-3 h-3', ...p }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" className={className} aria-hidden="true" {...p}>
      <path d="M2 6.2 4.8 9 10 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function Plus({ className = 'w-5 h-5', ...p }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...p}>
      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Sun(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function Moon(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function Star({ fill = 1, size = 16 }) {
  const pct = Math.max(0, Math.min(1, fill)) * 100;
  const d = 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
  return (
    <span className="relative inline-block" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 24 24" width={size} height={size} className="absolute inset-0" style={{ color: 'var(--line-2)' }} fill="currentColor"><path d={d} /></svg>
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <svg viewBox="0 0 24 24" width={size} height={size} style={{ maxWidth: 'none', color: 'var(--brand-text)' }} fill="currentColor"><path d={d} /></svg>
      </span>
    </span>
  );
}

export function Mail(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="m3.5 6 8.5 7 8.5-7" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function WhatsAppIcon(p) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.1c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.91-4.64-4.09-.13-.18-1.1-1.47-1.1-2.81 0-1.33.7-1.99.95-2.26.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.23.55.78 1.9.85 2.04.07.13.11.3.02.48-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.6-.13.25.09 1.57.74 1.84.88.27.13.45.2.52.31.07.11.07.66-.17 1.34Z" />
    </svg>
  );
}
