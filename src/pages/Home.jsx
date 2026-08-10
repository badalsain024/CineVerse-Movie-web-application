import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import MovieSlider from '../components/MovieSlider';
import GenrePills from '../components/GenrePills';
import { tmdb } from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';

export default function Home() {
  const [sections, setSections] = useState({
    trending: null,
    popular: null,
    topRated: null,
    upcoming: null,
    nowPlaying: null,
  });
  const { history } = useWatchlist();

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [trending, popular, topRated, upcoming, nowPlaying] = await Promise.all([
        tmdb.trending(),
        tmdb.popular(),
        tmdb.topRated(),
        tmdb.upcoming(),
        tmdb.nowPlaying(),
      ]);
      if (!mounted) return;
      setSections({
        trending: trending.results,
        popular: popular.results,
        topRated: topRated.results,
        upcoming: upcoming.results,
        nowPlaying: nowPlaying.results,
      });
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      <HeroBanner movies={sections.trending || []} />

      <div className="relative z-10 -mt-8 space-y-2 pb-24">
        <MovieSlider
          eyebrow="Now Trending"
          title="Trending Today"
          movies={sections.trending}
          loading={!sections.trending}
        />

        {history.length > 0 && (
          <MovieSlider
            eyebrow="Pick up where you left off"
            title="Continue Watching"
            movies={history}
            loading={false}
          />
        )}

        <MovieSlider
          eyebrow="Fresh in theaters"
          title="Recently Added"
          movies={sections.nowPlaying}
          loading={!sections.nowPlaying}
        />

        <MovieSlider
          eyebrow="Crowd favorites"
          title="Popular Movies"
          movies={sections.popular}
          loading={!sections.popular}
        />

        {/* Premium CTA section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-4 my-10 overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-secondary via-base-card to-secondary p-8 sm:mx-8 sm:p-14"
        >
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-accent">Curated for you</p>
              <h3 className="film-title text-3xl text-white sm:text-4xl">Build a watchlist worth bragging about.</h3>
              <p className="mt-2 max-w-md text-sm text-ink-muted">
                Save what you want to watch and pick it up on any device, any time.
              </p>
            </div>
            <Link to="/watchlist" className="btn-primary whitespace-nowrap">
              Go to Watchlist
            </Link>
          </div>
        </motion.section>

        <MovieSlider
          eyebrow="Acclaimed"
          title="Top Rated"
          movies={sections.topRated}
          loading={!sections.topRated}
        />

        <MovieSlider
          eyebrow="Coming soon"
          title="Upcoming"
          movies={sections.upcoming}
          loading={!sections.upcoming}
        />

        <section className="px-4 py-10 sm:px-8">
          <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">Explore</p>
          <h2 className="film-title mb-6 text-2xl text-ink sm:text-3xl">Browse by Genre</h2>
          <GenrePills />
        </section>
      </div>
    </div>
  );
}
