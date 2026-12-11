import { useRef } from 'react';
import { gsap, useGsap, MOTION_OK, SplitText } from '../../lib/gsap';

/**
 * Inner-page opener. The title is set huge; two bars from the mark slide in
 * along the 60deg axis. `index` lists the real sections on the page as
 * jump links so the header doubles as navigation.
 */
export default function PageHeader({ title, intro, index = [], kicker }) {
  const ref = useRef(null);

  useGsap((_, mm) => {
    mm.add(MOTION_OK, () => {
      const el = ref.current;
      const h1 = el.querySelector('h1');
      const tl = gsap.timeline({ delay: 0.1 });
      tl.from(el.querySelectorAll('[data-bar]'), { xPercent: -120, duration: 1.4, stagger: 0.12, ease: 'expo.inOut' }, 0);
      SplitText.create(h1, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit(self) {
          return tl.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.08, ease: 'expo.out' }, 0.25);
        },
      });
      tl.from(el.querySelectorAll('[data-fade]'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.6);
    });
  }, ref);

  return (
    <header ref={ref} className="relative overflow-hidden pt-[calc(var(--nav-h)+clamp(56px,9vw,120px))] pb-[clamp(56px,8vw,112px)]">
      <div aria-hidden="true" className="absolute left-0 top-[calc(var(--nav-h)+28px)] w-[46vw] max-w-[720px] pointer-events-none">
        <span data-bar className="bar" style={{ '--bar-h': 'clamp(10px,1.3vw,18px)' }} />
        <span data-bar className="bar mt-[clamp(8px,1vw,14px)] w-[62%] opacity-50" style={{ '--bar-h': 'clamp(10px,1.3vw,18px)' }} />
      </div>
      <div className="shell relative">
        {kicker && <p data-fade className="t-meta mb-6">{kicker}</p>}
        <h1 className="t-mega max-w-[14ch]" style={{ '--wdth': 114 }}>{title}</h1>
        {(intro || index.length > 0) && <div className="mt-10 md:mt-14 grid gap-10 md:grid-cols-12 items-end">
          {intro && <p data-fade className="t-lead md:col-span-7">{intro}</p>}
          {index.length > 0 && (
            <nav data-fade aria-label="On this page" className="md:col-span-4 md:col-start-9">
              <ul className="border-t border-[var(--line-2)]">
                {index.map((item) => (
                  <li key={item.href} className="border-b border-[var(--line)]">
                    <a href={item.href} className="group flex items-center justify-between py-3 text-[length:var(--fs-sm)] font-medium text-[var(--fg-2)] hover:text-[var(--fg)] transition-colors">
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="h-[6px] w-[14px] bg-[var(--brand)] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" style={{ clipPath: 'polygon(3px 0,100% 0,calc(100% - 3px) 100%,0 100%)' }} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>}
      </div>
    </header>
  );
}
