import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMenu, FiX, FiBookmark, FiHeart, FiUser } from 'react-icons/fi';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Genres', to: '/genre/28' },
  { label: 'Watchlist', to: '/watchlist' },
  { label: 'Favorites', to: '/favorites' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-card' : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="film-title text-2xl text-white sm:text-3xl">
            CINE<span className="text-primary">VERSE</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors ${
                  isActive ? 'text-accent' : 'text-ink-muted hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative py-1">
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-accent"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center sm:flex">
            <AnimatePresence initial={false}>
              {searchOpen ? (
                <motion.form
                  key="search"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  onSubmit={submitSearch}
                  className="overflow-hidden"
                >
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onBlur={() => !query && setSearchOpen(false)}
                    placeholder="Search movies…"
                    className="w-full rounded-full glass px-4 py-2 text-sm text-white placeholder:text-ink-faint focus:outline-none"
                  />
                </motion.form>
              ) : (
                <motion.button
                  key="icon"
                  onClick={() => setSearchOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                  aria-label="Open search"
                >
                  <FiSearch className="h-5 w-5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/watchlist"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 sm:flex"
            aria-label="Watchlist"
          >
            <FiBookmark className="h-5 w-5" />
          </Link>
          <Link
            to="/favorites"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 sm:flex"
            aria-label="Favorites"
          >
            <FiHeart className="h-5 w-5" />
          </Link>
          <Link
            to="/profile"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white"
            aria-label="Profile"
          >
            <FiUser className="h-4 w-4" />
          </Link>

          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden"
            aria-label="Open menu"
          >
            <FiMenu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] glass-strong md:hidden"
          >
            <div className="flex items-center justify-between px-4 py-3">
              <span className="film-title text-2xl text-white">
                CINE<span className="text-primary">VERSE</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-white">
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={submitSearch} className="px-4 pb-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies…"
                className="w-full rounded-full glass px-4 py-3 text-white placeholder:text-ink-faint focus:outline-none"
              />
            </form>
            <div className="flex flex-col gap-1 px-4">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-white/5 py-4 text-lg text-ink"
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
