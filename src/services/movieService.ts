import type { Movie } from '../types/movie';
import moviesApiClient from './httpClient';

const Api = {
  SEARCH_MOVIES: '/search/movie',
} as const;

interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export const fetchMovies = async (query: string): Promise<MoviesResponse> => {
  const response = await moviesApiClient.get<MoviesResponse>(
    Api.SEARCH_MOVIES,
    {
      params: {
        query,
      },
    },
  );
  return response.data;
};
