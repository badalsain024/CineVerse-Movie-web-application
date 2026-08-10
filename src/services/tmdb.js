import axios from 'axios';
import { mockMovies, mockGenres } from './mockData.js';

// Get a free API key at https://www.themoviedb.org/settings/api
// then create a .env file (see .env.example) with VITE_TMDB_API_KEY=your_key
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE = 'https://image.tmdb.org/t/p';
// Returns null when there's no path so components can render a styled
// gradient placeholder instead of a broken image request.
export const posterUrl = (path, size = 'w500') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;
export const backdropUrl = (path, size = 'original') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Central place to swap in mock data if no API key is configured yet,
// so the UI is always demoable out of the box.
export const hasApiKey = Boolean(API_KEY);

const request = async (path, params = {}, fallback) => {
  if (!hasApiKey) return fallback;
  try {
    const { data } = await api.get(path, { params });
    return data;
  } catch (err) {
    console.error(`TMDB request failed: ${path}`, err);
    return fallback;
  }
};

export const tmdb = {
  trending: (window = 'day') =>
    request(`/trending/movie/${window}`, {}, { results: mockMovies.trending }),
  popular: (page = 1) =>
    request('/movie/popular', { page }, { results: mockMovies.popular }),
  topRated: (page = 1) =>
    request('/movie/top_rated', { page }, { results: mockMovies.topRated }),
  upcoming: (page = 1) =>
    request('/movie/upcoming', { page }, { results: mockMovies.upcoming }),
  nowPlaying: (page = 1) =>
    request('/movie/now_playing', { page }, { results: mockMovies.nowPlaying }),
  byGenre: (genreId, page = 1) =>
    request(
      '/discover/movie',
      { with_genres: genreId, page, sort_by: 'popularity.desc' },
      { results: mockMovies.popular.filter((m) => m.genre_ids.includes(Number(genreId))) }
    ),
  genres: () => request('/genre/movie/list', {}, { genres: mockGenres }),
  search: (query, page = 1) =>
    request(
      '/search/movie',
      { query, page },
      {
        results: mockMovies.popular.filter((m) =>
          m.title.toLowerCase().includes(String(query).toLowerCase())
        ),
      }
    ),
  details: (id) =>
    request(
      `/movie/${id}`,
      { append_to_response: 'credits,videos,similar,reviews' },
      {
        ...mockMovies.popular.find((m) => String(m.id) === String(id)),
        credits: { cast: [], crew: [] },
        videos: { results: [] },
        similar: { results: mockMovies.popular.slice(0, 6) },
        reviews: { results: [] },
        genres: mockGenres.filter((g) =>
          (mockMovies.popular.find((m) => String(m.id) === String(id))?.genre_ids || []).includes(g.id)
        ),
        production_companies: [],
      }
    ),
};

export default tmdb;
