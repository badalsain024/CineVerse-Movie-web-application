import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiClock, FiTrendingUp } from 'react-icons/fi';
import { tmdb } from '../services/tmdb';
import { useDebounce } from '../hooks/useDebounce';
import { useRecentSearches } from '../hooks/useRecentSearches';
import MovieCard from '../components/MovieCard';
import { SkeletonRow } from '../components/SkeletonCard';

const TRENDING_TERMS = ['Sci-Fi epics', 'Award winners', 'Hidden gems', 'Based on true stories'];
const SORTS = [
  { key: 'relevance', label: 'Relevance' },
  { key: 'rating', label: 'Rating' },
  { key: 'popularity', label: 'Popularity' },
];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const initialQ = params.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState('relevance');
  const debounced = useDebounce(query, 400);
  const { recent, addSearch, clearSearches } = useRecentSearches();

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    tmdb.search(debounced).then((data) => {
      setResults(data.results || []);
      setLoading(false);
      addSearch(debounced);
    });
    setParams(debounced ? { q: debounced } : {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const sorted = useMemo(() => {
    const list = [...results];
    if (sort === 'rating') list.sort((a, b) => b.vote_average - a.vote_average);
    if (sort === 'popularity') list.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    return list;
  }, [results, sort]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-32 sm:px-8">
      <div className="relative mx-auto max-w-2xl">
        <FiSearch className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies, genres, moods…"
          className="w-full rounded-full glass px-14 py-4 text-lg text-white placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-white"
            aria-label="Clear search"
          >
            <FiX className="h-5 w-5" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!debounced.trim() ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-auto mt-12 max-w-2xl space-y-10"
          >
            {recent.length > 0 && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                    <FiClock className="h-3.5 w-3.5" /> Recent Searches
                  </p>
                  <button onClick={clearSearches} className="text-xs text-ink-faint hover:text-primary">
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recent.map((r) => (
                    <button
                      key={r}
                      onClick={() => setQuery(r)}
                      className="rounded-full glass px-4 py-2 text-sm text-ink-muted hover:text-white"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                <FiTrendingUp className="h-3.5 w-3.5" /> Trending Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TERMS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setQuery(t)}
                    className="rounded-full bg-gradient-to-r from-primary/20 to-accent/10 px-4 py-2 text-sm text-white hover:from-primary/30"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-muted">
                {loading ? 'Searching…' : `${sorted.length} results for "${debounced}"`}
              </p>
              <div className="flex gap-2">
                {SORTS.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSort(s.key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      sort === s.key ? 'bg-primary text-white' : 'glass text-ink-muted hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <SkeletonRow count={10} />
            ) : sorted.length === 0 ? (
              <div className="py-20 text-center">
                <p className="film-title text-3xl text-ink-muted">No matches found</p>
                <p className="mt-2 text-sm text-ink-faint">Try a different title, actor, or genre.</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-5">
                {sorted.map((m, i) => (
                  <MovieCard key={m.id} movie={m} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
