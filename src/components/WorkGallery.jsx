import React, { useEffect, useMemo, useRef, useState } from 'react';

import Video1 from '../assets/videos/Enhancer-HD-WhatsApp Video 2026-05-21 at 4.09.40 PM.mp4';
import Video2 from '../assets/videos/Enhancer-HD-WhatsApp Video 2026-05-21 at 4.21.43 PM-0.mp4';
import Video3 from '../assets/videos/Enhancer-HD-WhatsApp Video 2026-05-21 at 5.22.50 PM-0.mp4';

const brandGradient = 'linear-gradient(135deg, #2979FF, #7B2FFF)';

export default function WorkGallery() {
  const projects = useMemo(
    () => [
      {
        title: 'Innovative Design Solutions',
        video: Video1,
      },
      {
        title: 'Innovative Design Solutions',
        video: Video2,
      },
      {
        title: 'Innovative Design Solutions',
        video: Video3,
      },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  const videoRef = useRef(null);
  const swipeStateRef = useRef({ x0: null, y0: null, lastX: null, lastY: null, dragging: false });

  const goNext = () => setActiveIndex((i) => (i + 1) % projects.length);
  const goPrev = () => setActiveIndex((i) => (i - 1 + projects.length) % projects.length);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.pause();
    try {
      el.currentTime = 0;
    } catch {
      // no-op
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // If autoplay is blocked, user can still interact.
      });
    }
  }, [activeIndex]);

  const handleVideoEnded = () => {
    goNext();
  };

  const startSwipe = (clientX, clientY) => {
    swipeStateRef.current = {
      x0: clientX,
      y0: clientY,
      lastX: clientX,
      lastY: clientY,
      dragging: true,
    };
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

  return (
    <section className="w-full mt-[40px]">
      <div
        className="relative w-full"
        style={{ overflow: 'hidden' }}
        aria-label="Featured Work Gallery"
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
        <div
          key={activeIndex}
          className="relative"
          style={{ height: 520, width: '100%', opacity: 1, transition: 'opacity 0.4s ease' }}
        >
          <video
            key={active.video}
            ref={videoRef}
            src={active.video}
            muted
            loop={false}
            playsInline
            autoPlay
            onEnded={handleVideoEnded}
            className="absolute inset-0"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.35)' }} />
        </div>

        <div
          className="absolute left-1/2 top-[170px] -translate-x-1/2"
          style={{
            background: 'rgba(20,20,20,0.65)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderRadius: 10,
            padding: '14px 40px',
            transition: 'opacity 0.4s ease',
          }}
        >
          <span
            className="font-barlow font-[400]"
            style={{ color: '#ffffff', fontSize: 18, letterSpacing: '0.04em' }}
          >
            {active.title}
          </span>
        </div>

        <div className="absolute left-[26px] bottom-[34px] flex gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="transition-all"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255,255,255,0.15)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#fff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = brandGradient;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M15 18L9 12L15 6"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="transition-all"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255,255,255,0.15)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#fff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = brandGradient;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 18L15 12L9 6"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

