import { useRef } from 'react';
import FluxMark from './ui/FluxMark';
import Button from './ui/Button';
import FloatingContact from './ui/FloatingContact';
import Wave from '../assets/optimized/process-image.webp';
import { gsap, useGsap, MOTION_OK } from '../lib/gsap';
import { LOADER_EXIT_EVENT } from './HomeLoader';

const STATS = [
  { value: 12, suffix: '+', label: 'Project' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
  { value: 0, suffix: '+', label: 'Missed Project Deadlines' },
  { value: 8, suffix: '+', label: 'Industries Served' },
  { value: 17, suffix: '+', label: 'Team' },
  { value: 100, suffix: '%', label: 'ownership' },
];

const AUDIENCE = ['Founders', 'Businesses', 'Creators', 'Changemakers'];

export default function Hero() {
  const ref = useRef(null);

  useGsap((_, mm) => {
    const el = ref.current;
    const q = (s) => el.querySelectorAll(s);

    // Stats always show their real values; motion only enhances.
    q('[data-stat]').forEach((n) => { n.textContent = n.dataset.stat; });

    mm.add(MOTION_OK, () => {
      const lines = q('[data-line]');
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(lines, { yPercent: 115, '--wdth': 62 }, { yPercent: 0, '--wdth': 118, duration: 1.6, stagger: 0.1, ease: 'expo.out' }, 0)
        .from(q('[data-hero-bar]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'expo.inOut' }, 0.15)
        .from(q('[data-mark-wrap] [data-mark="top"]'), { x: 900, y: -500, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.1)
        .from(q('[data-mark-wrap] [data-mark="stem"]'), { x: -500, y: 900, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.2)
        .from(q('[data-mark-wrap] [data-mark="fold"]'), { x: 900, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, 0.35)
        .from(q('[data-hero-in]'), { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.07 }, 0.55)
        .from(q('[data-chip]'), { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.85);

      // Chain on the intro loader when it is on screen.
      if (document.documentElement.dataset.loading === 'true') {
        const play = () => tl.play();
        window.addEventListener(LOADER_EXIT_EVENT, play, { once: true });
        return () => window.removeEventListener(LOADER_EXIT_EVENT, play);
      }
      tl.play(0.15);
      return undefined;
    });

    // Scroll: headline lines shear apart, mark pieces separate and tilt.
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 };
      gsap.to(q('[data-line-wrap]')[0], { xPercent: -6, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-line-wrap]')[2], { xPercent: 5, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-mark-tilt]'), { rotateZ: -10, yPercent: 14, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-mark-wrap] [data-part="top"]'), { x: 160, y: -60, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-mark-wrap] [data-part="fold"]'), { x: 220, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-mark-wrap] [data-part="stem"]'), { x: -60, y: 140, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-wave]'), { yPercent: 18, ease: 'none', scrollTrigger: st });
    });

    // Pointer: the mark tilts in 3D toward the cursor.
    mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
      const tilt = el.querySelector('[data-mark-3d]');
      const rx = gsap.quickTo(tilt, 'rotateX', { duration: 1.2, ease: 'power3.out' });
      const ry = gsap.quickTo(tilt, 'rotateY', { duration: 1.2, ease: 'power3.out' });
      const move = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        ry(nx * 22);
        rx(-ny * 18);
      };
      window.addEventListener('pointermove', move, { passive: true });
      return () => window.removeEventListener('pointermove', move);
    });

    // Stats count up once visible.
    mm.add(MOTION_OK, () => {
      q('[data-stat]').forEach((n) => {
        const end = Number(n.dataset.stat);
        const o = { v: 0 };
        n.textContent = '0';
        gsap.to(o, {
          v: end, duration: 1.6, ease: 'power3.out',
          scrollTrigger: { trigger: n, start: 'top 95%', once: true },
          onUpdate: () => { n.textContent = String(Math.round(o.v)); },
        });
      });
    });
  }, ref);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden" aria-labelledby="hero-title">
      <FloatingContact />

      {/* Background: technical dot grid + (dark mode) wave render */}
      <div aria-hidden="true" className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_70%_35%,#000_10%,transparent_70%)]" />
      <div aria-hidden="true" data-wave className="wave-layer mix-blend-screen" style={{ backgroundImage: `url(${Wave})`, top: '35%', opacity: 'calc(var(--wave-opacity) * 0.6)', maskImage: 'linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)' }} />

      <div className="shell relative pt-[calc(var(--nav-h)+clamp(28px,6vh,72px))]">
        {/* Meta row */}
        <div data-hero-in className="flex flex-wrap gap-x-10 gap-y-2 t-meta">
          <span>ESTABLISHED . 2025</span>
          <span>REMOTE-FIRST COMPANY</span>
        </div>

        {/* Mark — layered in 3D */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 right-[-18vw] top-[calc(var(--nav-h)+4vh)] w-[78vw] opacity-25
                     md:right-[-4vw] md:w-[52vw] md:opacity-100 lg:right-[0vw] lg:w-[42vw] lg:top-[calc(var(--nav-h)+2vh)] max-w-[720px]"
          style={{ perspective: '1400px' }}
        >
          <div data-mark-tilt>
            <div data-mark-3d data-mark-wrap style={{ transformStyle: 'preserve-3d' }} className="relative">
              <FluxMark className="w-full h-auto overflow-visible drop-shadow-[0_40px_80px_rgba(27,68,217,0.35)]" title="" />
              {/* depth echo */}
              <FluxMark className="absolute inset-0 w-full h-auto opacity-[0.12] blur-[1px]" style={{ transform: 'translateZ(-140px) scale(1.06)' }} title="" />
            </div>
          </div>
        </div>

        {/* Headline */}
        <h1
          id="hero-title"
          aria-label="BUILT IN AFRICA - BUILT FOR THE WORLD."
          className="relative z-10 mt-[clamp(28px,6vh,64px)] font-[800] leading-[0.86] tracking-[-0.04em] text-[var(--fg)] text-[clamp(2.9rem,8.6vw,9.75rem)]"
        >
          <span data-line-wrap className="block overflow-hidden pb-[0.04em]"><span data-line className="block" style={{ fontVariationSettings: "'wdth' var(--wdth, 118)" }}>BUILT IN AFRICA</span></span>
          <span data-line-wrap className="block overflow-hidden pb-[0.04em]">
            <span data-line className="flex items-center gap-[0.18em]" style={{ fontVariationSettings: "'wdth' var(--wdth, 118)" }}>
              <span data-hero-bar aria-hidden="true" className="bar shrink-0 w-[1.5em]" style={{ '--bar-h': '0.2em' }} />
              <span>BUILT FOR</span>
            </span>
          </span>
          <span data-line-wrap className="block overflow-hidden pb-[0.04em]"><span data-line className="block" style={{ fontVariationSettings: "'wdth' var(--wdth, 118)" }}>THE WORLD.</span></span>
        </h1>

        {/* Support row */}
        <div className="relative z-10 mt-[clamp(40px,7vh,80px)] grid gap-10 lg:grid-cols-12 items-end pb-[clamp(48px,8vh,88px)]">
          <div className="lg:col-span-6">
            <p data-hero-in className="t-lead text-[var(--fg)] max-w-[34ch]">
              We design and build digital products that help African founders and businesses compete and win globally.
            </p>
            <p data-hero-in className="mt-5 text-[var(--fs-lead)] font-[700] t-brand" style={{ fontVariationSettings: "'wdth' 112" }}>
              Agile. Scalable. Always evolving.
            </p>
          </div>
          <div className="lg:col-span-6 lg:justify-self-end flex flex-col gap-7 lg:items-end">
            <p className="flex flex-wrap items-center gap-2 text-[var(--fg-3)] t-sm lg:justify-end" aria-label="For Founders, Businesses, Creators and Changemakers">
              <span data-chip>For</span>
              {AUDIENCE.map((a, i) => (
                <span key={a} className="contents">
                  {i === 3 && <span data-chip>and</span>}
                  <span data-chip className="px-3 py-1.5 border border-[var(--line-2)] bg-[var(--bg)] text-[var(--fg)] font-medium">{a}</span>
                </span>
              ))}
            </p>
            <div data-hero-in className="flex flex-wrap gap-3">
              <Button to="/work" variant="ghost">VIEW OUR WORK</Button>
              <Button href="#contact">START A PROJECT</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted delivery strip */}
      <div className="relative border-y border-[var(--line)] bg-[var(--bg-2)]">
        <div className="shell py-8 md:py-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8">
            <p className="text-[var(--fs-sm)] font-[700] tracking-[0.06em] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 115" }}>
              TRUSTED DELIVERY • PROVEN OUTCOMES
            </p>
            <p className="t-sm text-[var(--fg-3)]">Small, focused engagements. Clear deliverables. Built for long-term impact.</p>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-[var(--line)]">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col pt-5 pb-1 pr-4 border-[var(--line)] lg:[&:not(:last-child)]:border-r lg:pl-5 lg:first:pl-0">
                <dt className="order-2 t-sm text-[var(--fg-3)] mt-2">{s.label}</dt>
                <dd className="order-1 m-0 text-[clamp(2.25rem,4vw,3.6rem)] font-[800] leading-none tracking-[-0.03em] text-[var(--fg)] tabular-nums flex items-baseline" style={{ fontVariationSettings: "'wdth' 120" }}>
                  <span data-stat={s.value}>{s.value}</span>
                  <span className="t-brand">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
