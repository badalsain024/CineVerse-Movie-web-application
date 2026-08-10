// Lightweight fallback dataset shaped like TMDB responses, used only when
// VITE_TMDB_API_KEY is not set — keeps the UI fully demoable out of the box.
const titles = [
  { title: 'Nocturne City', tagline: 'The night never sleeps.', genre_ids: [28, 53], vote_average: 8.2, backdrop_path: null, poster_path: null },
  { title: 'Glass Horizon', tagline: 'Some borders are worth crossing.', genre_ids: [18, 12], vote_average: 7.6, backdrop_path: null, poster_path: null },
  { title: 'The Last Signal', tagline: 'Somewhere, something is listening.', genre_ids: [878, 27], vote_average: 8.7, backdrop_path: null, poster_path: null },
  { title: 'Paper Moon Diner', tagline: 'Love, served at 2 a.m.', genre_ids: [10749, 35], vote_average: 7.1, backdrop_path: null, poster_path: null },
  { title: 'Iron Meridian', tagline: 'Empires fall from within.', genre_ids: [28, 36], vote_average: 8.0, backdrop_path: null, poster_path: null },
  { title: 'Static & Bone', tagline: 'Every secret leaves a signal.', genre_ids: [9648, 53], vote_average: 7.8, backdrop_path: null, poster_path: null },
  { title: 'Wildflower County', tagline: 'Home is a place you outgrow.', genre_ids: [18], vote_average: 7.4, backdrop_path: null, poster_path: null },
  { title: 'Redshift', tagline: 'The universe is running out of time.', genre_ids: [878], vote_average: 8.4, backdrop_path: null, poster_path: null },
  { title: 'Velvet Choir', tagline: 'A killer with perfect pitch.', genre_ids: [80, 9648], vote_average: 7.9, backdrop_path: null, poster_path: null },
  { title: 'The Cartographer', tagline: 'Some maps lead nowhere on purpose.', genre_ids: [12, 14], vote_average: 8.1, backdrop_path: null, poster_path: null },
  { title: 'Salt & Static', tagline: 'The coast keeps its own secrets.', genre_ids: [53, 9648], vote_average: 7.5, backdrop_path: null, poster_path: null },
  { title: 'Ashfall', tagline: 'Rebuild, or be buried.', genre_ids: [28, 878], vote_average: 8.3, backdrop_path: null, poster_path: null },
];

const buildList = (seedOffset = 0) =>
  titles.map((t, i) => ({
    id: 1000 + i + seedOffset,
    overview:
      'A story of ambition, loss, and reinvention set against a world that refuses to stay still — where every choice narrows the road ahead.',
    release_date: `202${(i % 5) + 1}-0${(i % 9) + 1}-1${i % 9}`,
    runtime: 96 + ((i * 7) % 60),
    ...t,
  }));

export const mockMovies = {
  trending: buildList(0),
  popular: buildList(20),
  topRated: buildList(40).sort((a, b) => b.vote_average - a.vote_average),
  upcoming: buildList(60),
  nowPlaying: buildList(80),
};

export const mockGenres = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 10749, name: 'Romance' },
  { id: 16, name: 'Animation' },
  { id: 12, name: 'Adventure' },
  { id: 80, name: 'Crime' },
  { id: 9648, name: 'Mystery' },
  { id: 53, name: 'Thriller' },
];
