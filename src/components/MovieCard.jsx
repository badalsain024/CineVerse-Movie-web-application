import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlus, FiCheck, FiHeart, FiStar } from 'react-icons/fi';
import { posterUrl } from '../services/tmdb';
import { formatYear, formatRating } from '../utils/format';
import { useWatchlist } from '../context/WatchlistContext';

export default function MovieCard({ movie, index = 0 }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { toggleWatchlist, toggleFavorite, isInWatchlist, isFavorite } = useWatchlist();
  const poster = posterUrl(movie.poster_path);
  const inWatchlist = isInWatchlist(movie.id);
  const favorited = isFavorite(movie.id);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
      className="group relative w-[168px] shrink-0 sm:w-[190px]"
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-base-card shadow-card transition-transform duration-200 ease-out will-change-transform group-hover:shadow-glow"
      >
        <Link to={`/movie/${movie.id}`} aria-label={`View details for ${movie.title}`}>
          {poster ? (
            <img
              src={poster}
              alt={movie.title}
              loading="lazy"
              className="h-full w-full scale-100 object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary to-base-card p-4 text-center">
              <span className="font-display text-2xl tracking-wide text-accent/80">{movie.title}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </Link>

        {/* Rating badge — HUD-style monospace, part of the signature system */}
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full glass-strong px-2 py-1 text-xs font-mono text-accent">
          <FiStar className="h-3 w-3 fill-accent animate-pulseGlow" />
          {formatRating(movie.vote_average)}
        </div>

        {/* Actions */}
        <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWatchlist(movie);
            }}
            aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
            className={`flex h-8 w-8 items-center justify-center rounded-full glass-strong transition-colors ${
              inWatchlist ? 'text-accent' : 'text-white hover:text-accent'
            }`}
          >
            {inWatchlist ? <FiCheck className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(movie);
            }}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            className={`flex h-8 w-8 items-center justify-center rounded-full glass-strong transition-colors ${
              favorited ? 'text-primary' : 'text-white hover:text-primary'
            }`}
          >
            <FiHeart className={`h-4 w-4 ${favorited ? 'fill-primary' : ''}`} />
          </button>
        </div>

        {/* Bottom info on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="line-clamp-1 text-sm font-semibold text-white">{movie.title}</p>
          <p className="font-mono text-[11px] text-ink-muted">{formatYear(movie.release_date)}</p>
        </div>
      </div>
    </motion.div>
  );
}
