import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Ambient floating particles — small embers drifting upward through the
 * hero, evoking dust in a projector beam rather than generic "confetti".
 * Pure CSS/Framer Motion, no canvas, so it stays cheap on low-end devices.
 */
export default function ParticleField({ count = 26, className = '' }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        duration: 10 + Math.random() * 14,
        delay: Math.random() * 10,
        drift: (Math.random() - 0.5) * 60,
        opacity: 0.15 + Math.random() * 0.35,
        gold: Math.random() > 0.6,
      })),
    [count]
  );

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: '110%', x: 0, opacity: 0 }}
          animate={{ y: '-10%', x: p.drift, opacity: [0, p.opacity, p.opacity, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
          }}
          className={`absolute rounded-full ${p.gold ? 'bg-accent' : 'bg-primary'}`}
        />
      ))}
    </div>
  );
}
