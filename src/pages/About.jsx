import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const stack = [
  'React 18 + Vite', 'Tailwind CSS', 'Framer Motion', 'React Router',
  'Axios', 'TMDB API', 'Swiper.js', 'React Icons',
];

export default function About() {
  return (
    <div className="mx-auto max-w-[900px] px-4 pb-24 pt-32 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">The Project</p>
        <h1 className="film-title text-5xl text-white sm:text-6xl">About CineVerse</h1>
        <p className="mt-5 max-w-2xl text-ink-muted">
          CineVerse is a frontend showcase — a streaming-platform interface built to explore what a
          premium, cinematic UI feels like when every interaction is considered: motion, hierarchy,
          typography, and pace. It's powered by live data from The Movie Database, with a fallback to
          local sample data so the interface is always demoable.
        </p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-14"
      >
        <h2 className="film-title mb-5 text-2xl text-white">Built With</h2>
        <div className="flex flex-wrap gap-3">
          {stack.map((s) => (
            <span key={s} className="rounded-full glass px-4 py-2 text-sm text-ink-muted">
              {s}
            </span>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-14 grid gap-4 sm:grid-cols-3"
      >
        {[
          { label: 'Skeleton loading', copy: 'Every list shows shimmer placeholders while data streams in.' },
          { label: 'Persistent state', copy: 'Watchlist, favorites, and history live in localStorage.' },
          { label: 'Debounced search', copy: 'Live search waits for you to pause before it queries.' },
        ].map((f) => (
          <div key={f.label} className="rounded-2xl glass p-5">
            <p className="mb-1 font-semibold text-white">{f.label}</p>
            <p className="text-sm text-ink-muted">{f.copy}</p>
          </div>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 rounded-3xl glass-strong p-10 text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-2xl text-white">
          DEV
        </div>
        <h2 className="film-title text-2xl text-white">Built by a frontend developer</h2>
        <p className="mt-2 text-sm text-ink-muted">Open to feedback, collaboration, and new opportunities.</p>
        <div className="mt-6 flex justify-center gap-3">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-ghost">
            <FiGithub className="h-4 w-4" /> GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn-primary">
            <FiLinkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </motion.section>
    </div>
  );
}
