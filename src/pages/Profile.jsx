import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiFilm, FiHeart, FiBookmark, FiBell, FiLock, FiMonitor } from 'react-icons/fi';
import { useWatchlist } from '../context/WatchlistContext';
import { mockGenres } from '../services/mockData';
import { posterUrl } from '../services/tmdb';
import { Link } from 'react-router-dom';

const STAT_ICONS = { watched: FiFilm, favorites: FiHeart, watchlist: FiBookmark };

export default function Profile() {
  const { history, favorites, watchlist } = useWatchlist();
  const [toggles, setToggles] = useState({ autoplay: true, notifications: true, subtitles: false });

  const topGenres = useMemo(() => {
    const counts = {};
    [...history, ...favorites].forEach((m) =>
      (m.genre_ids || []).forEach((id) => {
        counts[id] = (counts[id] || 0) + 1;
      })
    );
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, count]) => ({ name: mockGenres.find((g) => g.id === Number(id))?.name || 'Other', count }));
  }, [history, favorites]);

  const stats = [
    { key: 'watched', label: 'Watched', value: history.length },
    { key: 'favorites', label: 'Favorites', value: favorites.length },
    { key: 'watchlist', label: 'Watchlist', value: watchlist.length },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left"
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-display text-white shadow-glow">
          <FiUser />
        </div>
        <div>
          <h1 className="film-title text-4xl text-white">Guest Viewer</h1>
          <p className="text-sm text-ink-muted">Member since your first visit · Data stored locally in this browser</p>
        </div>
      </motion.div>

      <div className="mt-10 grid grid-cols-3 gap-4">
        {stats.map((s, i) => {
          const Icon = STAT_ICONS[s.key];
          return (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 text-center"
            >
              <Icon className="mx-auto mb-2 h-5 w-5 text-accent" />
              <p className="font-mono text-3xl text-white">{s.value}</p>
              <p className="text-xs text-ink-muted">{s.label}</p>
            </motion.div>
          );
        })}
      </div>

      <section className="mt-12">
        <h2 className="film-title mb-4 text-2xl text-white">Favorite Genres</h2>
        {topGenres.length === 0 ? (
          <p className="text-sm text-ink-muted">Watch or favorite a few movies to see your taste profile.</p>
        ) : (
          <div className="space-y-3">
            {topGenres.map((g) => (
              <div key={g.name} className="flex items-center gap-3">
                <span className="w-28 shrink-0 text-sm text-ink-muted">{g.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(g.count / topGenres[0].count) * 100}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="film-title mb-4 text-2xl text-white">Watch History</h2>
        {history.length === 0 ? (
          <p className="text-sm text-ink-muted">Movies you open will show up here.</p>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {history.map((m) => (
              <Link key={m.id} to={`/movie/${m.id}`} className="w-24 shrink-0">
                <div className="aspect-[2/3] overflow-hidden rounded-xl bg-base-card">
                  {posterUrl(m.poster_path) ? (
                    <img src={posterUrl(m.poster_path)} alt={m.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center p-2 text-center text-[11px] text-accent/80">
                      {m.title}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="film-title mb-4 text-2xl text-white">Settings</h2>
        <div className="space-y-3">
          <SettingRow
            icon={<FiMonitor />}
            label="Autoplay trailers"
            checked={toggles.autoplay}
            onToggle={() => setToggles((t) => ({ ...t, autoplay: !t.autoplay }))}
          />
          <SettingRow
            icon={<FiBell />}
            label="New release notifications"
            checked={toggles.notifications}
            onToggle={() => setToggles((t) => ({ ...t, notifications: !t.notifications }))}
          />
          <SettingRow
            icon={<FiLock />}
            label="Subtitles by default"
            checked={toggles.subtitles}
            onToggle={() => setToggles((t) => ({ ...t, subtitles: !t.subtitles }))}
          />
        </div>
      </section>
    </div>
  );
}

function SettingRow({ icon, label, checked, onToggle }) {
  return (
    <div className="flex items-center justify-between rounded-2xl glass px-5 py-4">
      <span className="flex items-center gap-3 text-sm text-ink">
        <span className="text-accent">{icon}</span>
        {label}
      </span>
      <button
        onClick={onToggle}
        aria-pressed={checked}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-white/10'}`}
      >
        <motion.span
          animate={{ x: checked ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 h-4 w-4 rounded-full bg-white"
        />
      </button>
    </div>
  );
}
