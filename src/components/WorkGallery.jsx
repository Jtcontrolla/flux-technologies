import React, { useEffect, useRef, useState } from 'react';

import AppCommerce from '../assets/optimized/photos/app-commerce.webp';
import AppAi from '../assets/optimized/photos/app-ai.webp';
import AppFintech from '../assets/optimized/photos/app-fintech.webp';
import MiniLuxury from '../assets/optimized/photos/mini-luxury.webp';
import AppFocus from '../assets/optimized/photos/app-focus.webp';
import AppCrypto from '../assets/optimized/photos/app-crypto.webp';
import MiniJewelry from '../assets/optimized/photos/mini-jewelry.webp';
import WebPortfolio from '../assets/optimized/photos/web-portfolio.webp';
import MiniBeauty from '../assets/optimized/photos/mini-beauty.webp';
import { ArrowLeft, ArrowRight } from './ui/Icons';

const SLIDES = [
  { title: 'E-commerce Experiences', image: AppCommerce },
  { title: 'AI-Powered Products', image: AppAi },
  { title: 'Fintech Apps', image: AppFintech },
  { title: 'Luxury Retail Apps', image: MiniLuxury },
  { title: 'Productivity Tools', image: AppFocus },
  { title: 'Crypto & Trading', image: AppCrypto },
  { title: 'Brand Storefronts', image: MiniJewelry },
  { title: 'Portfolio Websites', image: WebPortfolio },
  { title: 'Beauty & Lifestyle Commerce', image: MiniBeauty },
];

const INTERVAL = 3600;

/** Coverflow: centre card faces you, neighbours fan out in 3D on each side. */
function pose(offset) {
  const a = Math.abs(offset);
  if (a > 3) return { transform: `translate(-50%,-50%) translateX(${Math.sign(offset) * 150}%) scale(.6)`, opacity: 0, z: 0 };
  const x = offset * 62 - Math.sign(offset) * (a > 1 ? (a - 1) * 14 : 0);
  const rot = -offset * 28;
  const scale = 1 - a * 0.14;
  return {
    transform: `translate(-50%,-50%) translateX(${x}%) rotateY(${rot}deg) scale(${scale})`,
    opacity: a === 3 ? 0 : 1 - a * 0.22,
    z: 10 - a,
  };
}

export default function WorkGallery() {
  const n = SLIDES.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const stageRef = useRef(null);
  const swipe = useRef({ x0: null, y0: null, x: null, y: null, on: false });

  const goNext = () => setActive((i) => (i + 1) % n);
  const goPrev = () => setActive((i) => (i - 1 + n) % n);

  // Reduced motion: start paused; the user can still press play.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return undefined;
    const id = window.setTimeout(() => {
      if (document.visibilityState === 'visible') goNext();
    }, INTERVAL);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, visible]);

  const start = (x, y) => { swipe.current = { x0: x, y0: y, x, y, on: true }; };
  const move = (x, y) => { if (swipe.current.on) { swipe.current.x = x; swipe.current.y = y; } };
  const end = () => {
    const s = swipe.current;
    if (!s.on || s.x0 == null) return;
    s.on = false;
    const dx = s.x - s.x0;
    const dy = s.y - s.y0;
    if (Math.abs(dy) > Math.abs(dx) * 1.2) return;
    if (dx <= -40) goNext();
    else if (dx >= 40) goPrev();
  };

  const pad = (v) => String(v).padStart(2, '0');

  return (
    <section className="shell" aria-label="Featured Work Gallery" aria-roledescription="carousel">
      <div data-clip>
        <div
          ref={stageRef}
          className="relative w-full overflow-hidden bg-[#05070f] select-none cut-corner"
          style={{ '--cut': '56px' }}
          onTouchStart={(e) => { const t = e.touches[0]; if (t) start(t.clientX, t.clientY); }}
          onTouchMove={(e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }}
          onTouchEnd={end}
          onMouseDown={(e) => start(e.clientX, e.clientY)}
          onMouseMove={(e) => move(e.clientX, e.clientY)}
          onMouseUp={end}
          onMouseLeave={end}
        >
          {/* Ambient backdrop: the active image, blurred */}
          <div aria-hidden="true" className="absolute inset-0">
            {SLIDES.map((s, i) => (
              <img
                key={s.title}
                src={s.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 transition-opacity duration-1000"
                style={{ opacity: i === active ? 0.45 : 0 }}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/40 to-[#05070f]/70" />
          </div>

          <div className="relative h-[min(78vh,680px)] min-h-[440px] w-full" style={{ perspective: '1400px' }}>
            {SLIDES.map((s, i) => {
              let offset = i - active;
              if (offset > n / 2) offset -= n;
              if (offset < -n / 2) offset += n;
              const p = pose(offset);
              const isActive = offset === 0;
              return (
                <button
                  key={s.title}
                  type="button"
                  tabIndex={isActive ? -1 : 0}
                  aria-hidden={Math.abs(offset) > 2}
                  aria-label={isActive ? s.title : `Show ${s.title}`}
                  onClick={() => setActive(i)}
                  className="absolute left-1/2 top-[46%] w-[min(58vw,300px)] md:w-[min(30vw,340px)] aspect-[4/5] cursor-pointer will-change-transform"
                  style={{
                    transform: p.transform,
                    opacity: p.opacity,
                    zIndex: p.z,
                    transition: 'transform 1s cubic-bezier(.16,1,.3,1), opacity .8s ease',
                    pointerEvents: Math.abs(offset) > 2 ? 'none' : 'auto',
                  }}
                >
                  <span className="media-frame slant-img block w-full h-full shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                    <img src={s.image} alt={isActive ? s.title : ''} loading="lazy" decoding="async" draggable="false" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Title plate */}
          <div className="absolute left-5 right-5 md:left-10 top-6 md:top-10 flex items-center gap-4 z-20">
            <span aria-hidden="true" className="bar w-10" style={{ '--bar-h': '8px' }} />
            <span key={active} className="text-white/90 text-sm md:text-base tracking-[0.04em] animate-[popIn_.6s_ease_both]" aria-live="polite">
              {SLIDES[active].title}
            </span>
          </div>

          {/* Controls */}
          <div className="absolute left-5 right-5 md:left-10 md:right-10 bottom-6 md:bottom-10 flex items-end justify-between gap-6 z-20">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="grid place-items-center w-12 h-12 border border-white/25 text-white hover:bg-[var(--brand)] hover:border-[var(--brand)] transition-colors duration-300 cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="grid place-items-center w-12 h-12 border border-white/25 text-white hover:bg-[var(--brand)] hover:border-[var(--brand)] transition-colors duration-300 cursor-pointer"
              >
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                aria-pressed={paused}
                className="grid place-items-center w-12 h-12 border border-white/25 text-white hover:bg-white/10 transition-colors duration-300 cursor-pointer"
              >
                {paused ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 text-white">
              <span className="text-sm tabular-nums tracking-[0.1em]">
                {pad(active + 1)} <span className="text-white/40">/ {pad(n)}</span>
              </span>
              <div className="hidden sm:flex gap-1.5" aria-hidden="true">
                {SLIDES.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1 transition-all duration-500 ${i === active ? 'w-10 bg-[var(--brand)]' : 'w-4 bg-white/30'}`}
                    style={{ transform: 'skewX(-30deg)' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
