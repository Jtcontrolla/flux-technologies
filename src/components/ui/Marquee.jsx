import { SERVICE_TAGS } from '../../data/site';

/** Continuous services band. Duplicate copy is hidden from assistive tech. */
export default function Marquee({ items = SERVICE_TAGS, reverse = false, tone = 'brand', duration = 48 }) {
  const toneCls = tone === 'brand'
    ? 'bg-[var(--brand)] text-white'
    : 'bg-[var(--bg-2)] text-[var(--fg)] border-y border-[var(--line)]';

  const Row = ({ hidden }) => (
    <ul className={`flex items-center shrink-0 ${hidden ? 'marquee-dup' : ''}`} aria-hidden={hidden || undefined}>
      {items.map((label, i) => (
        <li key={`${label}-${i}`} className="flex items-center">
          <span className="px-6 md:px-9 text-[clamp(1.25rem,2.4vw,2.1rem)] font-semibold tracking-[-0.01em] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 118" }}>
            {label}
          </span>
          <span aria-hidden="true" className="block w-[22px] h-[9px] shrink-0 opacity-70" style={{ background: 'currentColor', clipPath: 'polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%)' }} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee overflow-hidden py-6 md:py-8 ${toneCls}`} role="region" aria-label="Services we offer">
      <div className="marquee-track" style={{ '--marquee-dur': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
