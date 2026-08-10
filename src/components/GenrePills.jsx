import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const GENRE_ART = {
  28: { label: 'Action', from: '#E50914', to: '#FFD369' },
  35: { label: 'Comedy', from: '#FFD369', to: '#1A1A2E' },
  27: { label: 'Horror', from: '#3A0A0A', to: '#0B0B0F' },
  878: { label: 'Sci-Fi', from: '#1A1A2E', to: '#5B21B6' },
  10749: { label: 'Romance', from: '#E50914', to: '#831843' },
  16: { label: 'Animation', from: '#0EA5E9', to: '#1A1A2E' },
  12: { label: 'Adventure', from: '#D97706', to: '#0B0B0F' },
  80: { label: 'Crime', from: '#1A1A2E', to: '#0B0B0F' },
  9648: { label: 'Mystery', from: '#312E81', to: '#0B0B0F' },
  53: { label: 'Thriller', from: '#7F1D1D', to: '#0B0B0F' },
};

export default function GenrePills({ compact = false }) {
  const { genreId } = useParams();

  return (
    <div className={compact ? 'flex flex-wrap gap-2' : 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5'}>
      {Object.entries(GENRE_ART).map(([id, g], i) => {
        const active = String(genreId) === id;
        if (compact) {
          return (
            <Link
              key={id}
              to={`/genre/${id}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                active ? 'bg-primary text-white shadow-glow' : 'glass text-ink-muted hover:text-white'
              }`}
            >
              {g.label}
            </Link>
          );
        }
        return (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/genre/${id}`}
              style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
              className="group relative flex h-28 items-end overflow-hidden rounded-2xl p-4 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
              <span className="relative film-title text-2xl text-white">{g.label}</span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

export { GENRE_ART };
