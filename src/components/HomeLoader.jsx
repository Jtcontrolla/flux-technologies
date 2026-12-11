import { useRef, useState } from 'react';
import FluxMark from './ui/FluxMark';
import { gsap, useGsap } from '../lib/gsap';

export const LOADER_EXIT_EVENT = 'flux:loader-exit';

/**
 * Home intro: the three pieces of the mark assemble along their own axes,
 * a counter runs, then a slanted curtain lifts to reveal the page.
 * Fires LOADER_EXIT_EVENT as the curtain starts so the hero can chain on it.
 */
export default function HomeLoader({ onDone }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useGsap(() => {
    const el = ref.current;
    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.dataset.loading = 'true';

    const finish = () => {
      document.body.style.overflow = prevOverflow || '';
      delete root.dataset.loading;
      setVisible(false);
      onDone?.();
    };
    const exit = () => window.dispatchEvent(new Event(LOADER_EXIT_EVENT));

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.5, onStart: exit });
      return () => { tl.kill(); document.body.style.overflow = prevOverflow || ''; delete root.dataset.loading; };
    }

    const top = el.querySelector('[data-mark="top"]');
    const stem = el.querySelector('[data-mark="stem"]');
    const fold = el.querySelector('[data-mark="fold"]');
    const counter = el.querySelector('[data-counter]');
    const count = { v: 0 };

    const tl = gsap.timeline({ onComplete: finish });
    tl.set([top, stem, fold], { transformOrigin: '50% 50%' })
      .from(top, { x: -520, y: 300, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, 0.15)
      .from(stem, { x: -300, y: 520, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, 0.3)
      .from(fold, { x: 600, autoAlpha: 0, duration: 1.0, ease: 'expo.out' }, 0.5)
      .to(count, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { counter.textContent = String(Math.round(count.v)).padStart(3, '0'); } }, 0.1)
      .from(el.querySelectorAll('[data-word]'), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 0.55)
      .to(el.querySelector('[data-stage]'), { scale: 0.9, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 2.0)
      .add(exit, 2.15)
      .to(el, { clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)', duration: 0.85, ease: 'expo.inOut' }, 2.15);

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow || '';
      delete root.dataset.loading;
    };
  }, ref);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading Flux Creative Technologies"
      className="fixed inset-0 z-[9999] grid place-items-center bg-[#070A14] text-white"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
    >
      <div data-stage className="flex flex-col items-center">
        <FluxMark variant="mono" className="w-[clamp(88px,12vw,132px)] h-auto overflow-visible" title="" aria-hidden="true" />
        <div className="mt-8 overflow-hidden flex gap-[0.4em] text-[13px] font-semibold tracking-[0.18em]" style={{ fontVariationSettings: "'wdth' 120" }}>
          {['FLUX', 'CREATIVE', 'TECHNOLOGIES'].map((w) => <span key={w} data-word className="inline-block">{w}</span>)}
        </div>
      </div>
      <span data-counter className="absolute bottom-6 right-6 md:bottom-10 md:right-10 text-[clamp(2.5rem,6vw,5rem)] font-[800] leading-none tabular-nums text-white/15" style={{ fontVariationSettings: "'wdth' 125" }} aria-hidden="true">000</span>
    </div>
  );
}
