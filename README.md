# CineVerse

A premium, cinematic movie-streaming frontend built with React, Vite, Tailwind CSS, and Framer Motion. Portfolio-ready UI backed by the TMDB API, with a built-in mock dataset so the app is fully demoable even before you add a key.

## Getting started

```bash
npm install
cp .env.example .env      # then add your TMDB key
npm run dev
```

Get a free TMDB API key at https://www.themoviedb.org/settings/api (choose "API Read Access" → v3 auth "API Key"), then set it in `.env`:

```
VITE_TMDB_API_KEY=your_key_here
```

Without a key, the app automatically falls back to a small local dataset (`src/services/mockData.js`) so every page still works — useful for previewing the UI or for CI/screenshot pipelines without secrets.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally

## Structure

```
src/
 ├── assets        static images/icons
 ├── components     Navbar, HeroBanner, MovieCard, MovieSlider, TrailerModal, GenrePills, Feedback (spinner/toast/back-to-top)…
 ├── pages          Home, MovieDetails, Search, Genre, Watchlist, Favorites, Profile, About, NotFound
 ├── layouts        MainLayout (navbar + footer shell)
 ├── hooks          useDebounce, useRecentSearches
 ├── context        WatchlistContext (watchlist / favorites / history, persisted to localStorage)
 ├── services       tmdb.js (API layer), mockData.js (offline fallback)
 ├── utils          formatting helpers
 ├── styles         global CSS, glass/skeleton/button utility classes
 └── routes         AppRoutes.jsx (lazy-loaded, animated page transitions)
```

## Design system

- **Palette** — background `#0B0B0F`, primary `#E50914`, secondary `#1A1A2E`, accent `#FFD369`.
- **Type** — Bebas Neue for cinematic display headings, Plus Jakarta Sans for body/UI, JetBrains Mono for data (ratings, runtime, timestamps) — a small HUD-like signature used throughout.
- **Signature motif** — a sprocket-hole "reel divider" above the footer, nodding to a film strip's edge.
- **Motion** — Framer Motion page transitions, scroll-reveal cards, hover tilt on posters, an auto-advancing hero with a progress-bar indicator, and an animated mobile nav.

## Notes

- Trailers use TMDB's linked YouTube video, shown in an animated modal.
- Watchlist, favorites, and recently-viewed history all persist to `localStorage` — no backend required.
- Routes are code-split with `React.lazy` for a lean initial bundle.
