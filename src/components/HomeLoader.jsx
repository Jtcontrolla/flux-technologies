import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FluxMark from '../assets/fluxlogo.png';

const COLORS = {
  bg: '#000000',
  glow: 'rgba(155, 89, 255, 0.08)',
};

export default function HomeLoader({ onDone }) {
  const [visible, setVisible] = useState(true);
  const [showExitCurtain, setShowExitCurtain] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tExit = setTimeout(() => {
      setShowExitCurtain(true);
    }, 2800);

    const tFinish = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = prev || '';
      onDone?.();
    }, 3200);

    return () => {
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
              background: `radial-gradient(circle at 50% 50%, ${COLORS.glow} 0%, rgba(155,89,255,0) 60%)`,
              zIndex: 0,
            }}
          />

          <motion.div
            style={{
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <motion.img
              src={FluxMark}
              alt="Flux"
              style={{ width: 'clamp(72px, 12vw, 116px)', height: 'auto', objectFit: 'contain' }}
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
            />
          </motion.div>

          {/* Exit curtain */}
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

