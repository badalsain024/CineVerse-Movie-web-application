import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck, FiHeart, FiStar, FiClock } from 'react-icons/fi';
import { tmdb, backdropUrl, posterUrl } from '../services/tmdb';
import { formatRuntime, formatYear, formatRating } from '../utils/format';
import { LoadingSpinner } from '../components/Feedback';
import TrailerModal from '../components/TrailerModal';
import MovieSlider from '../components/MovieSlider';
import { useWatchlist } from '../context/WatchlistContext';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailerKey, setTrailerKey] = useState(null);
  const { toggleWatchlist, toggleFavorite, isInWatchlist, isFavorite, addToHistory } = useWatchlist();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    tmdb.details(id).then((data) => {
      if (!mounted) return;
      setMovie(data);
      setLoading(false);
      if (data) addToHistory(data);
    });
    window.scrollTo({ top: 0 });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading movie" />;
  if (!movie) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="film-title text-3xl text-white">Reel not found</h2>
        <p className="text-ink-muted">We couldn't find that title.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  const backdrop = backdropUrl(movie.backdrop_path);
  const poster = posterUrl(movie.poster_path);
  const trailer = movie.videos?.results?.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
  const inWatchlist = isInWatchlist(movie.id);
  const favorited = isFavorite(movie.id);
  const director = movie.credits?.crew?.find((c) => c.job === 'Director');

  return (
    <div>
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        {backdrop ? (
          <img src={backdrop} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-secondary via-base to-primary/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-base/90 via-transparent to-transparent" />
      </section>

      <div className="relative z-10 mx-auto -mt-40 max-w-[1300px] px-4 pb-20 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-48 shrink-0 overflow-hidden rounded-2xl shadow-glow sm:mx-0 sm:w-64"
          >
            {poster ? (
              <img src={poster} alt={movie.title} className="w-full" />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center bg-gradient-to-br from-secondary to-base-card p-4 text-center">
                <span className="film-title text-2xl text-accent/80">{movie.title}</span>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1"
          >
            <h1 className="film-title text-4xl text-white sm:text-6xl">{movie.title}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-sm text-ink-muted">
              <span className="flex items-center gap-1 text-accent">
                <FiStar className="h-4 w-4" /> {formatRating(movie.vote_average)}
              </span>
              <span>{formatYear(movie.release_date)}</span>
              <span className="flex items-center gap-1">
                <FiClock className="h-4 w-4" /> {formatRuntime(movie.runtime)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(movie.genres || []).map((g) => (
                <span key={g.id} className="rounded-full glass px-3 py-1 text-xs text-ink-muted">
                  {g.name}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-2xl text-ink-muted">{movie.overview}</p>

            {director && (
              <p className="mt-4 text-sm text-ink-muted">
                <span className="text-ink-faint">Director: </span>
                <span className="text-white">{director.name}</span>
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              {trailer && (
                <button onClick={() => setTrailerKey(trailer.key)} className="btn-primary">
                  <FiPlay className="h-4 w-4 fill-white" /> Watch Trailer
                </button>
              )}
              <button onClick={() => toggleWatchlist(movie)} className="btn-ghost">
                {inWatchlist ? <FiCheck className="h-4 w-4 text-accent" /> : <FiPlus className="h-4 w-4" />}
                {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
              <button onClick={() => toggleFavorite(movie)} className="btn-ghost">
                <FiHeart className={`h-4 w-4 ${favorited ? 'fill-primary text-primary' : ''}`} />
                {favorited ? 'Favorited' : 'Add to Favorites'}
              </button>
            </div>
          </motion.div>
        </div>

        {movie.credits?.cast?.length > 0 && (
          <section className="mt-16">
            <h2 className="film-title mb-6 text-2xl text-white">Cast</h2>
            <div className="flex gap-5 overflow-x-auto pb-2">
              {movie.credits.cast.slice(0, 10).map((c) => (
                <div key={c.cast_id || c.id} className="w-24 shrink-0 text-center">
                  <div className="aspect-square overflow-hidden rounded-full bg-base-card">
                    {c.profile_path ? (
                      <img src={posterUrl(c.profile_path, 'w200')} alt={c.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-xl text-ink-faint">
                        {c.name?.[0]}
                      </div>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-1 text-xs font-medium text-white">{c.name}</p>
                  <p className="line-clamp-1 text-[11px] text-ink-faint">{c.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {movie.production_companies?.length > 0 && (
          <section className="mt-12">
            <h2 className="film-title mb-4 text-2xl text-white">Production</h2>
            <div className="flex flex-wrap gap-3">
              {movie.production_companies.map((p) => (
                <span key={p.id} className="rounded-full glass px-4 py-2 text-sm text-ink-muted">
                  {p.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {movie.reviews?.results?.length > 0 && (
          <section className="mt-12">
            <h2 className="film-title mb-4 text-2xl text-white">Reviews</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {movie.reviews.results.slice(0, 4).map((r) => (
                <div key={r.id} className="glass rounded-2xl p-5">
                  <p className="mb-2 text-sm font-semibold text-accent">{r.author}</p>
                  <p className="line-clamp-4 text-sm text-ink-muted">{r.content}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {movie.similar?.results?.length > 0 && (
        <MovieSlider title="You Might Also Like" movies={movie.similar.results} loading={false} />
      )}

      <TrailerModal videoKey={trailerKey} onClose={() => setTrailerKey(null)} />
    </div>
  );
}
