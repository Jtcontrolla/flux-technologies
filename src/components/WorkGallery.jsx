import React, { useEffect, useMemo, useRef, useState } from 'react';

import Video1 from '../assets/optimized/video/work-1.mp4';
import Video2 from '../assets/optimized/video/work-2.mp4';
import Video3 from '../assets/optimized/video/work-3.mp4';
import Poster1 from '../assets/optimized/video/work-1-poster.jpg';
import Poster2 from '../assets/optimized/video/work-2-poster.jpg';
import Poster3 from '../assets/optimized/video/work-3-poster.jpg';
import { ArrowLeft, ArrowRight } from './ui/Icons';

export default function WorkGallery() {
  const projects = useMemo(
    () => [
      { title: 'Innovative Design Solutions', video: Video1, poster: Poster1 },
      { title: 'Innovative Design Solutions', video: Video2, poster: Poster2 },
      { title: 'Innovative Design Solutions', video: Video3, poster: Poster3 },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = projects[activeIndex];

  const videoRef = useRef(null);
  const swipeStateRef = useRef({ x0: null, y0: null, lastX: null, lastY: null, dragging: false });

  const goNext = () => setActiveIndex((i) => (i + 1) % projects.length);
  const goPrev = () => setActiveIndex((i) => (i - 1 + projects.length) % projects.length);

  // Reduced motion: start paused; the user can still press play.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.pause();
    try {
      el.currentTime = 0;
    } catch {
      // no-op
    }
    if (paused) return;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // If autoplay is blocked, user can still interact.
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (paused) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const handleVideoEnded = () => {
    goNext();
  };

  const startSwipe = (clientX, clientY) => {
    swipeStateRef.current = { x0: clientX, y0: clientY, lastX: clientX, lastY: clientY, dragging: true };
  };

  const updateSwipe = (clientX, clientY) => {
    const s = swipeStateRef.current;
    if (!s.dragging) return;
    s.lastX = clientX;
    s.lastY = clientY;
  };

  const endSwipe = () => {
    const s = swipeStateRef.current;
    if (!s.dragging || s.x0 == null || s.y0 == null) return;

    const dx = (s.lastX ?? s.x0) - s.x0;
    const dy = (s.lastY ?? s.y0) - s.y0;

    if (Math.abs(dy) > Math.abs(dx) * 1.2) return;

    const threshold = 40; // pixels
    if (dx <= -threshold) {
      goNext();
    } else if (dx >= threshold) {
      goPrev();
    }

    swipeStateRef.current.dragging = false;
  };

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="shell" aria-label="Featured Work Gallery">
      <div data-clip>
        <div
          className="relative w-full overflow-hidden bg-[#05070f] select-none cut-corner"
          style={{ '--cut': '56px' }}
          onTouchStart={(e) => {
            const t = e.touches[0];
            if (!t) return;
            startSwipe(t.clientX, t.clientY);
          }}
          onTouchMove={(e) => {
            const t = e.touches[0];
            if (!t) return;
            updateSwipe(t.clientX, t.clientY);
          }}
          onTouchEnd={() => endSwipe()}
          onMouseDown={(e) => startSwipe(e.clientX, e.clientY)}
          onMouseMove={(e) => updateSwipe(e.clientX, e.clientY)}
          onMouseUp={() => endSwipe()}
          onMouseLeave={() => endSwipe()}
        >
          <div key={activeIndex} className="relative h-[min(72vh,640px)] min-h-[360px] w-full animate-[popIn_.6s_ease_both]">
            <video
              key={active.video}
              ref={videoRef}
              src={active.video}
              poster={active.poster}
              muted
              loop={false}
              playsInline
              autoPlay={!paused}
              preload="metadata"
              onEnded={handleVideoEnded}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070f]/85 via-[#05070f]/20 to-[#05070f]/30" />
          </div>

          {/* Title plate */}
          <div className="absolute left-5 right-5 md:left-10 top-6 md:top-10 flex items-center gap-4">
            <span aria-hidden="true" className="bar w-10" style={{ '--bar-h': '8px' }} />
            <span className="text-white/90 text-sm md:text-base tracking-[0.04em]" aria-live="polite">
              {active.title}
            </span>
          </div>

          {/* Controls */}
          <div className="absolute left-5 right-5 md:left-10 md:right-10 bottom-6 md:bottom-10 flex items-end justify-between gap-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="grid place-items-center w-12 h-12 border border-white/25 text-white hover:bg-[var(--brand)] hover:border-[var(--brand)] transition-colors duration-300 cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="grid place-items-center w-12 h-12 border border-white/25 text-white hover:bg-[var(--brand)] hover:border-[var(--brand)] transition-colors duration-300 cursor-pointer"
              >
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={paused ? 'Play video' : 'Pause video'}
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
                {pad(activeIndex + 1)} <span className="text-white/40">/ {pad(projects.length)}</span>
              </span>
              <div className="hidden sm:flex gap-1.5" aria-hidden="true">
                {projects.map((p, i) => (
                  <span
                    key={i}
                    className={`h-1 transition-all duration-500 ${i === activeIndex ? 'w-10 bg-[var(--brand)]' : 'w-4 bg-white/30'}`}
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
