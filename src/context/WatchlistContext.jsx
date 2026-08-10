import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const WatchlistContext = createContext(null);

const readStorage = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => readStorage('cineverse:watchlist'));
  const [favorites, setFavorites] = useState(() => readStorage('cineverse:favorites'));
  const [history, setHistory] = useState(() => readStorage('cineverse:history'));

  useEffect(() => {
    localStorage.setItem('cineverse:watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('cineverse:favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cineverse:history', JSON.stringify(history));
  }, [history]);

  const toggleWatchlist = useCallback((movie) => {
    setWatchlist((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [movie, ...prev]
    );
  }, []);

  const toggleFavorite = useCallback((movie) => {
    setFavorites((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [movie, ...prev]
    );
  }, []);

  const addToHistory = useCallback((movie) => {
    setHistory((prev) => {
      const withoutDup = prev.filter((m) => m.id !== movie.id);
      return [{ ...movie, watchedAt: Date.now() }, ...withoutDup].slice(0, 20);
    });
  }, []);

  const isInWatchlist = useCallback((id) => watchlist.some((m) => m.id === id), [watchlist]);
  const isFavorite = useCallback((id) => favorites.some((m) => m.id === id), [favorites]);

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        favorites,
        history,
        toggleWatchlist,
        toggleFavorite,
        addToHistory,
        isInWatchlist,
        isFavorite,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used within WatchlistProvider');
  return ctx;
};
