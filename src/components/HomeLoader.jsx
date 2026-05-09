import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const _motion = motion;
import FluxMark from '../assets/fluxlogo.png';


const COLORS = {
  bg: '#000000',
  sage: '#C8D5C8',
  glow: 'rgba(155, 89, 255, 0.07)',
  bottom: 'rgba(200, 213, 200, 0.60)',
};

function FilmGrain() {
  // SVG grain as data-uri so we can keep everything self-contained.
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/>
        <feColorMatrix type='matrix' values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .35 0'/>
      </filter>
      <rect width='220' height='220' filter='url(#n)' opacity='.65'/>
    </svg>
  `.trim();

  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');

  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        opacity: 0.04,
        pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,${encoded}")`,
        backgroundSize: '220px 220px',
        mixBlendMode: 'overlay',
      }}
    />
  );
}

export default function HomeLoader({ onDone }) {
  const letters = useMemo(() => 'FLUX'.split(''), []);
  const [visible, setVisible] = useState(true);
  const [showExitCurtain, setShowExitCurtain] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tHold = setTimeout(() => {
      // phase 2/3/4 handled by motion timings
    }, 300);

    const tExit = setTimeout(() => {
      setShowExitCurtain(true);
    }, 2800);

    const tFinish = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = prev || '';
      onDone?.();
    }, 3200);

    return () => {
      clearTimeout(tHold);
      clearTimeout(tExit);
      clearTimeout(tFinish);
      document.body.style.overflow = prev || '';
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="home-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.1 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: COLORS.bg,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 45%, ${COLORS.glow} 0%, rgba(155,89,255,0) 60%)`,
              zIndex: 0,
            }}
          />
          <FilmGrain />

          {/* Center Content */}
          <div
            className="fixed inset-0 flex flex-col items-center justify-center mt-[180px]"
            style={{ zIndex: 2 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Phase 2 */}
              <motion.div
                aria-label="FLUX"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.01, delay: 0.3 }}
                style={{ lineHeight: 0.9 }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: 0,
                    letterSpacing: 0,
                    whiteSpace: 'pre',
                    justifyContent: 'center',
                  }}
                >
                  {letters.map((ch, i) => (
                    <motion.span
                      key={`${ch}-${i}`}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                        delay: 0.3 + i * 0.08,
                      }}
                      style={{
                        fontFamily: 'Barlow, sans-serif',
                        fontWeight: 800,
                        color: COLORS.sage,
                        textTransform: 'uppercase',
                        fontSize: 'clamp(80px, 12vw, 160px)',
                        letterSpacing: '12px',
                        // Start tighter than target and animate spacing (applied on container below)
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </div>

                {/* Letter spacing expansion (0 -> 12) */}
                <motion.div
                  aria-hidden
                  style={{
                    position: 'relative',
                    marginTop: '-0.95em',
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    fontSize: 'clamp(80px, 12vw, 160px)',
                    color: COLORS.sage,
                    letterSpacing: 0,
                    opacity: 0.0,
                  }}
                  initial={{ letterSpacing: 0, opacity: 0 }}
                  animate={{ letterSpacing: 12, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.3,
                  }}
                >
                  FLUX
                </motion.div>
              </motion.div>

              {/* Phase 3 */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9, ease: 'easeOut' }}
                style={{ marginTop: 8 }}
              >
                <div
                  style={{
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 400,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: 12,
                    color: COLORS.sage,
                    overflow: 'hidden',
                  }}
                >
                  <motion.span
                    style={{ display: 'inline-block' }}
                    initial={{ clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 0.5, delay: 0.9, ease: 'easeOut' }}
                  >
                    CREATIVE TECHNOLOGIES
                  </motion.span>
                </div>
              </motion.div>
            </div>

            {/* Spacer to push bottom elements near bottom edge */}
            <div style={{ flex: 1 }} />

            {/* Bottom elements */}
            <div
              style={{
                position: 'fixed',
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 2,
                pointerEvents: 'none',
              }}
            >
              {/* Bottom Left */}
              <motion.div
                style={{
                  position: 'absolute',
                  left: 32,
                  bottom: 32,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                <p
                  className="fixed bottom-8 left-8 text-[11px] tracking-[3px] uppercase"
                  style={{
                    margin: 0,
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 400,
                    color: COLORS.bottom,
                  }}
                >
                  EST . 2025 . LAGOS
                </p>
              </motion.div>

              {/* Bottom Center */}
              <motion.div
                style={{
                  position: 'absolute',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  bottom: 32,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                <p
                  className="fixed bottom-8 left-1/2 -translate-x-1/2 text-[11px] tracking-[3px] uppercase"
                  style={{
                    margin: 0,
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 400,
                    color: COLORS.bottom,
                  }}
                >
                  REMOTE
                </p>
              </motion.div>

              <motion.div
                style={{ position: 'absolute', right: 32, bottom: 32, transformOrigin: 'center' }}
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: showExitCurtain ? 360 : 360 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 1.3 }}
              >
                <motion.img
                  src={FluxMark}
                  alt="Flux"
                  style={{ width: 40, height: 40, objectFit: 'contain' }}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 1.3 }}
                />
              </motion.div>

              {/* Pulse on FLUX */}
              <motion.div
                initial={{ scale: 1 }}
                animate={showExitCurtain ? { scale: 1 } : { scale: [1, 1.02, 1] }}
                transition={{ duration: 0.8, ease: 'easeInOut', delay: 1.6 }}
                style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
              />
            </div>
          </div>

          {/* Exit curtain (Option A) */}
          <AnimatePresence>
            {showExitCurtain && (
              <motion.div
                key="curtain"
                initial={{ y: '100%' }}
                animate={{ y: '-100%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: COLORS.bg,
                  zIndex: 3,
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

