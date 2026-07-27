import axios from 'axios';
import type { AxiosInstance } from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';

const moviesApiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export default moviesApiClient;
