import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import MovieCard from './MovieCard';
import { SkeletonRow } from './SkeletonCard';
import 'swiper/css';
import 'swiper/css/free-mode';

export default function MovieSlider({ title, eyebrow, movies, loading, viewAllHref }) {
  if (!loading && (!movies || movies.length === 0)) return null;

  return (
    <section className="py-6">
      <div className="mb-4 flex items-end justify-between px-4 sm:px-8">
        <div>
          {eyebrow && (
            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">{eyebrow}</p>
          )}
          <h2 className="film-title text-2xl text-ink sm:text-3xl">{title}</h2>
        </div>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className="group flex items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
          >
            View all
            <FiChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      {loading ? (
        <SkeletonRow />
      ) : (
        <Swiper
          modules={[FreeMode, Mousewheel]}
          slidesPerView="auto"
          spaceBetween={16}
          freeMode
          mousewheel={{ forceToAxis: true }}
          className="!px-4 sm:!px-8"
        >
          {movies.map((movie, i) => (
            <SwiperSlide key={movie.id} style={{ width: 'auto' }}>
              <MovieCard movie={movie} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
}
