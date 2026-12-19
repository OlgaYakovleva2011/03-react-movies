import type { Movie } from "@/types/movie";

export type MoviesResponse = {
  results: Movie[];
};

const TMDB_SEARCH_URL = "https://api.themoviedb.org/3/search/movie";

export async function fetchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({
    query,
  });

  const response = await fetch(`${TMDB_SEARCH_URL}?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }

  const data: MoviesResponse = await response.json();
  return data.results;
}
