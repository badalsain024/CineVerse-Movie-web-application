import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const columns = [
  {
    heading: 'Browse',
    links: [
      { label: 'Trending', to: '/' },
      { label: 'Top Rated', to: '/' },
      { label: 'Upcoming', to: '/' },
      { label: 'Genres', to: '/genre/28' },
    ],
  },
  {
    heading: 'You',
    links: [
      { label: 'Watchlist', to: '/watchlist' },
      { label: 'Favorites', to: '/favorites' },
      { label: 'Profile', to: '/profile' },
    ],
  },
  {
    heading: 'Project',
    links: [{ label: 'About CineVerse', to: '/about' }],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-secondary/40">
      <div className="reel-divider" />
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-8 px-4 py-14 sm:grid-cols-4 sm:px-8">
        <div className="col-span-2 sm:col-span-1">
          <span className="film-title text-2xl text-white">
            CINE<span className="text-primary">VERSE</span>
          </span>
          <p className="mt-3 max-w-[220px] text-sm text-ink-muted">
            A cinematic streaming interface, built as a frontend showcase.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink transition-colors hover:text-accent"
              aria-label="GitHub"
            >
              <FiGithub className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink transition-colors hover:text-accent"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink transition-colors hover:text-accent"
              aria-label="Email"
            >
              <FiMail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">{col.heading}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-ink-muted transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 px-4 py-5 text-center font-mono text-xs text-ink-faint sm:px-8">
        Movie data via TMDB · Built with React, Tailwind CSS &amp; Framer Motion
      </div>
    </footer>
  );
}
