import { useRef } from 'react';
import { gsap, useGsap, MOTION_OK } from '../../lib/gsap';
import Button from './Button';
import FluxMark from './FluxMark';

/**
 * Full-bleed cobalt closing band. Used on About, Services and Work with the
 * original "Every Service. One Standard." copy (passed in so each page keeps
 * its own wording if it ever diverges).
 */
export default function CTABand({ title, body, cta = 'Start Project', href = '/#contact', onClick, headingLevel = 'h2' }) {
  const ref = useRef(null);
  const H = headingLevel;

  useGsap((_, mm) => {
    mm.add(MOTION_OK, () => {
      const el = ref.current;
      gsap.fromTo(el.querySelector('[data-mark]'), { rotate: -8, yPercent: 18 }, {
        rotate: 6, yPercent: -12, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from(el.querySelectorAll('[data-in]'), {
        y: 40, opacity: 0, duration: 1.1, stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 10%', toggleActions: 'play reverse play reverse' },
      });
    });
  }, ref);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--brand)] text-white">
      <div className="absolute inset-0 opacity-[0.12] dot-grid" style={{ '--grid-dot': 'rgba(255,255,255,0.8)' }} aria-hidden="true" />
      <div data-mark aria-hidden="true" className="absolute -right-[12vw] md:right-[-4vw] top-1/2 -translate-y-1/2 w-[78vw] md:w-[46vw] max-w-[760px] opacity-[0.16] pointer-events-none">
        <FluxMark variant="mono" title="" />
      </div>
      <div className="shell relative py-[clamp(96px,14vw,200px)]">
        <div className="max-w-[880px]">
          <H data-in className="t-h1 text-white" style={{ '--wdth': 116 }}>{title}</H>
          <p data-in className="mt-8 text-[length:var(--fs-lead)] leading-[1.5] text-white/85 max-w-[58ch]">{body}</p>
          <div data-in className="mt-12">
            <Button href={onClick ? undefined : href} onClick={onClick} variant="light">{cta}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
