import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LoadingSpinner } from '../components/Feedback';

// Lazy-loaded routes keep the initial bundle small (code splitting)
const Home = lazy(() => import('../pages/Home.jsx'));
const MovieDetails = lazy(() => import('../pages/MovieDetails.jsx'));
const Search = lazy(() => import('../pages/Search.jsx'));
const Genre = lazy(() => import('../pages/Genre.jsx'));
const Watchlist = lazy(() => import('../pages/Watchlist.jsx'));
const Favorites = lazy(() => import('../pages/Favorites.jsx'));
const Profile = lazy(() => import('../pages/Profile.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.35, ease: 'easeOut' },
};

function Page({ children }) {
  return <motion.div {...pageTransition}>{children}</motion.div>;
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingSpinner label="Loading page" />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/movie/:id" element={<Page><MovieDetails /></Page>} />
          <Route path="/search" element={<Page><Search /></Page>} />
          <Route path="/genre/:genreId" element={<Page><Genre /></Page>} />
          <Route path="/watchlist" element={<Page><Watchlist /></Page>} />
          <Route path="/favorites" element={<Page><Favorites /></Page>} />
          <Route path="/profile" element={<Page><Profile /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
