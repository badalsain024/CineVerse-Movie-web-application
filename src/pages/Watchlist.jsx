import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function Watchlist() {
  const { watchlist } = useWatchlist();

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">Saved for later</p>
        <h1 className="film-title text-4xl text-white sm:text-6xl">Your Watchlist</h1>
      </motion.div>

      {watchlist.length === 0 ? (
        <EmptyState
          icon={<FiBookmark className="h-10 w-10" />}
          title="Nothing saved yet"
          copy="Tap the plus icon on any movie card to add it here."
        />
      ) : (
        <div className="flex flex-wrap gap-5">
          {watchlist.map((m, i) => (
            <MovieCard key={m.id} movie={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ icon, title, copy }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl glass py-20 text-center"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/10 text-accent animate-floaty">
        {icon}
      </div>
      <h2 className="film-title text-2xl text-white">{title}</h2>
      <p className="max-w-xs text-sm text-ink-muted">{copy}</p>
      <Link to="/" className="btn-primary mt-2">
        Browse Movies
      </Link>
    </motion.div>
  );
}
