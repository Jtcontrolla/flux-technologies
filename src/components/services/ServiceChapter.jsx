import { useRef } from 'react';
import { useScrollReveals } from '../../lib/gsap';

/**
 * One service "chapter" on /services. Groups render as a spec sheet:
 * group name on the left, its offerings as a 2x2 grid of cells.
 */
export default function ServiceChapter({ id, title, intro, lead, groups, index }) {
  const ref = useRef(null);
  useScrollReveals(ref);

  return (
    <section id={id} ref={ref} data-chapter className="scroll-mt-[calc(var(--nav-h)+24px)] py-[clamp(64px,9vw,128px)] border-t border-[var(--line-2)] first:border-t-0 first:pt-0">
      <p className="t-meta flex items-center gap-3" aria-hidden="true">
        <span className="bar w-6" style={{ '--bar-h': '7px' }} />
        {String(index + 1).padStart(2, '0')} / 06
      </p>
      <h2 data-split className="t-h2 mt-6 max-w-[16ch]">{title}</h2>
      <p data-reveal className="t-lead mt-8">{intro}</p>
      <p data-reveal className="mt-10 font-[650] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 108" }}>{lead}</p>

      <div className="mt-8 border-t border-[var(--line)]">
        {groups.map((g) => (
          <div key={g.title} className="grid gap-6 md:grid-cols-12 py-8 border-b border-[var(--line)]">
            <h3 data-reveal className="md:col-span-4 t-h3 text-[clamp(1.1rem,1.5vw,1.35rem)] t-brand">{g.title}</h3>
            <ul data-reveal-group className="md:col-span-8 grid sm:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] m-0 p-0 list-none">
              {g.items.map((item, i) => (
                <li key={`${item}-${i}`} className="group relative bg-[var(--bg)] p-5 md:p-6 min-h-[112px] min-w-0 [overflow-wrap:anywhere] flex flex-col justify-between gap-6 transition-colors duration-500 hover:bg-[var(--bg-2)]">
                  <span aria-hidden="true" className="h-[6px] w-[18px] bg-[var(--line-2)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:w-[36px]" style={{ clipPath: 'polygon(3.5px 0,100% 0,calc(100% - 3.5px) 100%,0 100%)' }} />
                  <span className="text-[var(--fg)] font-[500] leading-[1.45]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
