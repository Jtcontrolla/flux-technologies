import { useEffect, useRef, useState } from 'react';

/**
 * A stack of image cards that rotates: the front card swipes out and moves to
 * the back while the next one slides forward. Auto-advances only while on
 * screen, the tab is visible and the pointer isn't over it. With reduced
 * motion it stays still; the dots still change the card.
 */
const POSES = [
  'translate3d(0,0,0) rotate(0deg) scale(1)',
  'translate3d(7%,-5%,0) rotate(5deg) scale(.93)',
  'translate3d(13%,-10%,0) rotate(10deg) scale(.86)',
];
const LEAVING = 'translate3d(-115%,8%,0) rotate(-14deg) scale(.95)';

export default function ImageDeck({ images, interval = 3800, className = '', imgProps = {} }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);
  const ref = useRef(null);
  const n = images.length;

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => setStill(Boolean(mq?.matches));
    sync();
    mq?.addEventListener?.('change', sync);
    return () => mq?.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (still || hold || !visible || n < 2) return undefined;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActive((i) => (i + 1) % n);
    }, interval);
    return () => window.clearInterval(id);
  }, [still, hold, visible, n, interval]);

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
      onPointerLeave={() => setHold(false)}
    >
      <div className="relative w-full h-full">
        {images.map((img, i) => {
          const pos = (i - active + n) % n;
          const leaving = pos === n - 1 && n > 3;
          const shown = pos < POSES.length;
          const transform = shown ? POSES[pos] : leaving ? LEAVING : POSES[POSES.length - 1];
          const opacity = shown ? (pos === 0 ? 1 : pos === 1 ? 0.85 : 0.55) : 0;
          return (
            <div
              key={img.src}
              aria-hidden={pos !== 0}
              className="absolute inset-0 media-frame slant-img shadow-[var(--shadow-lift)] will-change-transform"
              style={{
                position: 'absolute',
                inset: 0,
                transform,
                opacity,
                zIndex: leaving ? n + 1 : n - pos,
                transformOrigin: '50% 100%',
                transition: still ? 'none' : 'transform 1.1s cubic-bezier(.16,1,.3,1), opacity .9s ease',
              }}
            >
              <img
                src={img.src}
                alt={pos === 0 ? img.alt : ''}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: img.position || '50% 50%' }}
                {...(i === 0 ? imgProps : {})}
              />
            </div>
          );
        })}
      </div>

      <div className="absolute -bottom-9 right-0 flex items-center gap-1.5" role="group" aria-label="Choose image">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1} of ${n}`}
            aria-current={i === active}
            className="p-1.5 -m-0.5 cursor-pointer"
          >
            <span
              className={`block h-1 transition-all duration-500 ${i === active ? 'w-8 bg-[var(--brand)]' : 'w-3 bg-[var(--fg-3)] opacity-50'}`}
              style={{ transform: 'skewX(-30deg)' }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
