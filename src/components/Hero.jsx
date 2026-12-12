import { useRef } from 'react';
import FluxMark from './ui/FluxMark';
import Button from './ui/Button';
import FloatingContact from './ui/FloatingContact';
import Wave from '../assets/optimized/process-image.webp';
import ImageRing from './ui/ImageRing';
import PhotoRobot from '../assets/optimized/photos/ai-robot.webp';
import PhotoTeam from '../assets/optimized/photos/team-lagos.webp';
import PhotoDesk from '../assets/optimized/photos/holo-desk.webp';
import PhotoAiApp from '../assets/optimized/photos/app-ai.webp';
import PhotoCloud from '../assets/optimized/photos/cloud-boardroom.webp';
import PhotoMeeting from '../assets/optimized/photos/team-meeting.webp';
import PhotoHandshake from '../assets/optimized/photos/ai-handshake.webp';
import PhotoMinds from '../assets/optimized/photos/ai-minds.webp';

const HERO_IMAGES = [
  { src: PhotoRobot, alt: 'Humanoid robot interacting with floating digital interfaces', position: '38% 50%' },
  { src: PhotoTeam, alt: 'A team collaborating on laptops around a table', position: '50% 50%' },
  { src: PhotoDesk, alt: 'Holographic product interface floating above a desk', position: '45% 50%' },
  { src: PhotoAiApp, alt: 'Phone showing an AI assistant app with floating cards', position: '50% 40%' },
  { src: PhotoCloud, alt: 'Holographic cloud network above a boardroom table', position: '50% 50%' },
  { src: PhotoMeeting, alt: 'Colleagues reviewing documents in a bright office', position: '50% 35%' },
  { src: PhotoHandshake, alt: 'A robotic hand shaking a human hand', position: '50% 50%' },
  { src: PhotoMinds, alt: 'Two humanoid robots facing each other', position: '50% 50%' },
];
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
      tl.fromTo(lines, { yPercent: 115, '--wdth': 62 }, { yPercent: 0, '--wdth': 112, duration: 1.6, stagger: 0.1, ease: 'expo.out' }, 0)
        .from(q('[data-hero-bar]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'expo.inOut' }, 0.15)
        .from(q('[data-mark-wrap] [data-mark="top"]'), { x: 900, y: -500, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.1)
        .from(q('[data-mark-wrap] [data-mark="stem"]'), { x: -500, y: 900, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.2)
        .from(q('[data-mark-wrap] [data-mark="fold"]'), { x: 900, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, 0.35)
        .from(q('[data-hero-in]'), { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.07 }, 0.55)
        .from(q('[data-chip]'), { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.85)
        .fromTo(q('[data-hero-visual]'), { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' }, { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.2)
        .from(q('[data-hero-img]'), { scale: 1.45, duration: 2.2, ease: 'expo.out' }, 0.2);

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
      gsap.to(q('[data-hero-visual]'), { yPercent: -10, rotate: -2, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-hero-img]'), { yPercent: 8, ease: 'none', scrollTrigger: st });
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
      <div aria-hidden="true" data-wave className="wave-layer mix-blend-screen" style={{ backgroundImage: `url(${Wave})`, top: '45%', opacity: 'calc(var(--wave-opacity) * 0.3)', maskImage: 'linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)' }} />

      {/* Mark: a faint watermark only. It never sits behind text at full strength. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 right-[-30vw] top-[calc(var(--nav-h)+6vh)] w-[90vw] opacity-[0.08]
                   md:right-[-12vw] md:w-[60vw] lg:right-[-6vw] lg:w-[46vw] lg:opacity-[0.045] max-w-[760px]"
        style={{ perspective: '1400px' }}
      >
        <div data-mark-tilt>
          <div data-mark-3d data-mark-wrap style={{ transformStyle: 'preserve-3d' }} className="relative">
            <FluxMark className="w-full h-auto overflow-visible" title="" />
          </div>
        </div>
      </div>

      <div className="shell relative z-10 pt-[calc(var(--nav-h)+clamp(40px,9vh,112px))] pb-[clamp(64px,11vh,128px)] grid gap-14 lg:gap-12 lg:grid-cols-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div data-hero-in className="flex flex-wrap gap-x-10 gap-y-2 t-meta">
            <span>ESTABLISHED . 2025</span>
            <span>REMOTE-FIRST COMPANY</span>
          </div>

          <h1
            id="hero-title"
            aria-label="BUILT IN AFRICA - BUILT FOR THE WORLD."
            className="mt-8 md:mt-10 font-[800] leading-[0.9] tracking-[-0.035em] text-[var(--fg)] text-[clamp(2.6rem,9vw,4rem)] lg:text-[clamp(3.4rem,4.7vw,5.4rem)]"
          >
            <span data-line-wrap className="block overflow-hidden pb-[0.05em]"><span data-line className="block" style={{ fontVariationSettings: "'wdth' var(--wdth, 112)" }}>BUILT IN AFRICA</span></span>
            <span data-line-wrap className="block overflow-hidden pb-[0.05em]">
              <span data-line className="flex items-center gap-[0.2em]" style={{ fontVariationSettings: "'wdth' var(--wdth, 112)" }}>
                <span data-hero-bar aria-hidden="true" className="bar shrink-0 w-[1.3em]" style={{ '--bar-h': '0.18em' }} />
                <span>BUILT FOR</span>
              </span>
            </span>
            <span data-line-wrap className="block overflow-hidden pb-[0.05em]"><span data-line className="block" style={{ fontVariationSettings: "'wdth' var(--wdth, 112)" }}>THE WORLD.</span></span>
          </h1>

          <p data-hero-in className="mt-8 md:mt-10 t-lead text-[var(--fg)] max-w-[40ch]">
            We design and build digital products that help African founders and businesses compete and win globally.
          </p>
          <p data-hero-in className="mt-4 text-[length:var(--fs-lead)] font-[700] t-brand" style={{ fontVariationSettings: "'wdth' 112" }}>
            Agile. Scalable. Always evolving.
          </p>

          <p className="mt-8 flex flex-wrap items-center gap-2 text-[var(--fg-3)] t-sm" aria-label="For Founders, Businesses, Creators and Changemakers">
            <span data-chip>For</span>
            {AUDIENCE.map((a, i) => (
              <span key={a} className="contents">
                {i === 3 && <span data-chip>and</span>}
                <span data-chip className="px-3 py-1.5 border border-[var(--line-2)] bg-[var(--bg)] text-[var(--fg)] font-medium">{a}</span>
              </span>
            ))}
          </p>

          <div data-hero-in className="mt-10 flex flex-wrap gap-3">
            <Button href="#contact">START A PROJECT</Button>
            <Button to="/work" variant="ghost">VIEW OUR WORK</Button>
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 relative">
          <div data-hero-visual className="relative">
            <ImageRing
              images={HERO_IMAGES}
              className="aspect-[5/4] sm:aspect-[16/10] lg:aspect-[1/1]"
              imgProps={{ fetchPriority: 'high', 'data-hero-img': '' }}
            />
            <span aria-hidden="true" data-hero-bar className="bar absolute -left-6 bottom-10 w-28" style={{ '--bar-h': '12px' }} />
            <span aria-hidden="true" data-hero-bar className="bar absolute -left-2 bottom-3 w-16 opacity-50" style={{ '--bar-h': '12px' }} />
          </div>
        </div>
      </div>

      {/* Trusted delivery strip */}
      <div className="relative border-y border-[var(--line)] bg-[var(--bg-2)]">
        <div className="shell py-8 md:py-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8">
            <p className="text-[length:var(--fs-sm)] font-[700] tracking-[0.06em] text-[var(--fg)]" style={{ fontVariationSettings: "'wdth' 115" }}>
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
