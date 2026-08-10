import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';
import { EmptyState } from './Watchlist';

export default function Favorites() {
  const { favorites } = useWatchlist();

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">Loved titles</p>
        <h1 className="film-title text-4xl text-white sm:text-6xl">Your Favorites</h1>
      </motion.div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={<FiHeart className="h-10 w-10" />}
          title="No favorites yet"
          copy="Tap the heart icon on any movie card to save it here."
        />
      ) : (
        <div className="flex flex-wrap gap-5">
          {favorites.map((m, i) => (
            <MovieCard key={m.id} movie={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
