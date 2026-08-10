import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlay, FiInfo, FiStar } from 'react-icons/fi';
import { backdropUrl } from '../services/tmdb';
import { formatYear, truncate } from '../utils/format';
import ParticleField from './ParticleField';

const AUTO_MS = 7000;

export default function HeroBanner({ movies = [] }) {
  const [index, setIndex] = useState(0);
  const featured = movies.slice(0, 5);

  const next = useCallback(() => {
    setIndex((i) => (featured.length ? (i + 1) % featured.length : 0));
  }, [featured.length]);

  useEffect(() => {
    if (featured.length < 2) return;
    const t = setInterval(next, AUTO_MS);
    return () => clearInterval(t);
  }, [next, featured.length]);

  if (!featured.length) {
    return <div className="h-[70vh] w-full animate-pulse bg-base-card" />;
  }

  const movie = featured[index];
  const backdrop = backdropUrl(movie.backdrop_path);

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          {backdrop ? (
            <img src={backdrop} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-secondary via-base to-primary/20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-base/95 via-base/20 to-transparent" />
          <div className="absolute inset-0 bg-grain" />
        </motion.div>
      </AnimatePresence>

      <ParticleField count={22} />

      <div className="relative z-10 flex h-full max-w-[1600px] flex-col justify-end px-4 pb-20 sm:px-8 sm:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              <span className="rounded-full glass-strong px-3 py-1">Featured</span>
              <span className="flex items-center gap-1">
                <FiStar className="h-3 w-3" /> {movie.vote_average?.toFixed(1)}
              </span>
              <span>{formatYear(movie.release_date)}</span>
            </div>
            <h1 className="film-title text-5xl leading-none text-white drop-shadow-lg sm:text-7xl">
              {movie.title}
            </h1>
            <p className="mt-4 max-w-lg text-sm text-ink-muted sm:text-base">
              {truncate(movie.overview, 180)}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={`/movie/${movie.id}`} className="btn-primary">
                <FiPlay className="h-4 w-4 fill-white" /> Watch Trailer
              </Link>
              <Link to={`/movie/${movie.id}`} className="btn-ghost">
                <FiInfo className="h-4 w-4" /> More Info
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-2">
          {featured.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setIndex(i)}
              aria-label={`Show featured movie ${i + 1}`}
              className="group relative h-1.5 w-10 overflow-hidden rounded-full bg-white/15"
            >
              {i === index && (
                <motion.span
                  key={`${m.id}-progress`}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
                  className="absolute inset-y-0 left-0 bg-accent"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
