import { useRef } from 'react';
import { useScrollReveals } from '../../lib/gsap';
// Photos from Unsplash (Unsplash License); credits in src/assets/optimized/photos/CREDITS.md
import Design from '../../assets/optimized/photos/svc-design.webp';
import Engineering from '../../assets/optimized/photos/svc-engineering.webp';
import Project from '../../assets/optimized/photos/svc-project.webp';
import Infra from '../../assets/optimized/photos/svc-infra.webp';
import Ai from '../../assets/optimized/photos/svc-ai.webp';
import Consult from '../../assets/optimized/photos/svc-consult.webp';
import Network from '../../assets/optimized/visuals/network.webp';

const VISUALS = {
  design: Design,
  engineering: Engineering,
  project: Project,
  'it-infrastructure': Infra,
  'ai-ml': Ai,
  'tech-consulting': Consult,
};

/**
 * One service "chapter" on /services. Groups render as a spec sheet:
 * group name on the left, its offerings as a 2x2 grid of cells.
 */
export default function ServiceChapter({ id, title, intro, lead, groups, index, aiNote }) {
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

      {VISUALS[id] && (
        <div data-clip className="mt-10">
          <div className="media-frame slant-img aspect-[16/9]">
            <img src={VISUALS[id]} alt="" loading="lazy" decoding="async" width="1600" height="1067" data-parallax="12" className="scale-[1.12]" />
          </div>
        </div>
      )}

      {aiNote && (
        <aside data-slide="left" className="relative mt-10 overflow-hidden bg-[#070A14] text-white p-7 md:p-10 cut-corner" style={{ '--cut': '32px' }} aria-label="AI in our engineering">
          <span aria-hidden="true" className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: `url(${Network})` }} />
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[var(--brand)] text-white text-[11px] font-[700] tracking-[0.16em] uppercase">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              AI-powered
            </span>
            <p className="mt-5 text-[clamp(1.1rem,1.7vw,1.45rem)] leading-[1.5] font-[550] text-white max-w-[52ch]">{aiNote}</p>
          </div>
        </aside>
      )}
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
