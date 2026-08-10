import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const usePointerCapable = () => {
  const [capable, setCapable] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCapable(fine && !reduced);
  }, []);
  return capable;
};

/**
 * Custom cursor: a small dot with a trailing ring. The ring scales and
 * softens when hovering anything interactive (links, buttons, cards),
 * giving hover states a tactile, premium feel without extra markup —
 * it listens for the same elements the browser treats as clickable.
 */
export function CustomCursor() {
  const capable = usePointerCapable();
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 30 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (!capable) return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target;
      const interactive = target.closest?.('a, button, [role="button"], input, .cursor-hover');
      setHovering(Boolean(interactive));
    };
    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [capable, visible, x, y]);

  if (!capable) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 z-[200] transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <motion.div
        style={{ left: x, top: y }}
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
      <motion.div
        style={{ left: ringX, top: ringY }}
        animate={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          borderColor: hovering ? 'rgba(255,211,105,0.9)' : 'rgba(229,9,20,0.7)',
          backgroundColor: hovering ? 'rgba(255,211,105,0.08)' : 'rgba(229,9,20,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
    </div>
  );
}

/**
 * A soft radial glow that trails the cursor across the whole page —
 * ambient light rather than a decoration, kept low-opacity so it never
 * competes with content.
 */
export function MouseGlow() {
  const capable = usePointerCapable();
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const glowX = useSpring(x, { stiffness: 60, damping: 20 });
  const glowY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (!capable) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [capable, x, y]);

  if (!capable) return null;

  return (
    <motion.div
      aria-hidden
      style={{ left: glowX, top: glowY }}
      className="pointer-events-none fixed z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.10] mix-blend-screen"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,_#E50914_0%,_transparent_70%)]" />
    </motion.div>
  );
}

/**
 * Ripple-on-click layer: spawns a short-lived expanding ring at the click
 * point anywhere in the app, like a cinema seat light-up.
 */
export function RippleLayer() {
  const [ripples, setRipples] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onClick = (e) => {
      const id = ++idRef.current;
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[190] overflow-hidden">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.5, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ left: r.x, top: r.y }}
            className="absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
