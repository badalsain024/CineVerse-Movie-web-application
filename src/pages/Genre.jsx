import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { tmdb } from '../services/tmdb';
import { mockGenres } from '../services/mockData';
import MovieCard from '../components/MovieCard';
import { SkeletonRow } from '../components/SkeletonCard';
import GenrePills from '../components/GenrePills';

export default function Genre() {
  const { genreId } = useParams();
  const [movies, setMovies] = useState(null);
  const [sort, setSort] = useState('popularity');

  useEffect(() => {
    setMovies(null);
    tmdb.byGenre(genreId).then((data) => setMovies(data.results || []));
  }, [genreId]);

  const genreName = mockGenres.find((g) => String(g.id) === String(genreId))?.name || 'Movies';

  const sorted = movies
    ? [...movies].sort((a, b) =>
        sort === 'rating' ? b.vote_average - a.vote_average : (b.popularity || 0) - (a.popularity || 0)
      )
    : null;

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">Genre</p>
        <h1 className="film-title text-4xl text-white sm:text-6xl">{genreName}</h1>
      </motion.div>

      <div className="mb-8 overflow-x-auto pb-2">
        <GenrePills compact />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-ink-muted">{sorted ? `${sorted.length} titles` : 'Loading…'}</p>
        <div className="flex gap-2">
          {[
            { key: 'popularity', label: 'Popularity' },
            { key: 'rating', label: 'Rating' },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                sort === s.key ? 'bg-primary text-white' : 'glass text-ink-muted'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {!sorted ? (
        <SkeletonRow count={10} />
      ) : (
        <div className="flex flex-wrap gap-5">
          {sorted.map((m, i) => (
            <MovieCard key={m.id} movie={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
