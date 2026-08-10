import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFilm } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <motion.div
        animate={{ rotate: [0, -6, 6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="text-primary"
      >
        <FiFilm className="h-16 w-16" />
      </motion.div>
      <h1 className="film-title text-7xl text-white">404</h1>
      <p className="max-w-sm text-ink-muted">This scene didn't make the final cut. The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-2">Back to Home</Link>
    </div>
  );
}
