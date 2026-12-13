/**
 * Images stand in a circle like people holding hands and the circle turns
 * anticlockwise (seen from above). Each card has a front and a back face, so
 * the far side of the ring reads correctly (not mirrored) and slightly dimmed.
 * Pure CSS 3D: spins with a keyframe animation, pauses on hover, stands still
 * under reduced motion. Sizes use container query units to scale with the column.
 */
export default function ImageRing({ images, duration = 30, cardW = 27, className = '', imgProps = {} }) {
  const n = images.length;
  const step = 360 / n;
  const cardH = cardW * 1.32;
  const radius = (cardW / 2) / Math.tan(Math.PI / n) + 2.5; // cqw, small gap between hands

  return (
    <div className={`flux-ring relative ${className}`} style={{ containerType: 'inline-size' }}>
      <div className="absolute inset-0" style={{ perspective: '240cqw', perspectiveOrigin: '50% 20%' }}>
        <div
          className="flux-ring-spin absolute left-1/2 top-1/2"
          style={{ '--ring-dur': `${duration}s`, transformStyle: 'preserve-3d', width: 0, height: 0 }}
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              className="absolute"
              style={{
                width: `${cardW}cqw`,
                height: `${cardH}cqw`,
                left: `${-cardW / 2}cqw`,
                top: `${-cardH / 2}cqw`,
                transformStyle: 'preserve-3d',
                transform: `rotateY(${i * step}deg) translateZ(${radius}cqw)`,
              }}
            >
              {/* front face */}
              <figure className="flux-ring-face m-0 media-frame shadow-[0_30px_60px_-30px_rgba(7,10,20,0.55)]">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: img.position || '50% 50%' }}
                  {...(i === 0 ? imgProps : {})}
                />
              </figure>
              {/* back face: seen across the ring, so the image isn't mirrored */}
              <figure className="flux-ring-face m-0 media-frame" style={{ transform: 'rotateY(180deg)' }} aria-hidden="true">
                <img src={img.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: img.position || '50% 50%' }} />
                <span className="absolute inset-0 bg-[var(--bg)] opacity-45" />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
