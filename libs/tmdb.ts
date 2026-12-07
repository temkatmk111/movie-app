import { hallIds, SHOWTIMES } from "@/components/constants/halls";
import { cache } from "react";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) throw new Error("add API key to .env.local to load the movies.");
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`,
  
      { next: { revalidate: 3600 } },
    );
   

    return await response.json();
  } catch (error) {
    throw new Error("TMDB API sent an error", { cause: error });
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({
    ...movie,
    ...getSlot(index),
  }));
});

export const getMovies = async () => {
  const { results } = await requestMovieData<{ results: Movie[] }>(
    "now_playing",
  );

 
  
  return results;
};

export const getMovieDetail = async (movieID: number) => {
  // const { movieDetail } = await requestMovieData<{ movieDetail: Movie }>(
  //   String(movieID),
  // );
  // return movieDetail;
};


export const requestNextMovieData = async <T>(path: string): Promise<T> => {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) throw new Error("add API key to .env.local to load the movies.");
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}&append_to_response=videos,credits`,
      { next: { revalidate: 3600 } },
    );

    return await response.json();
  } catch (error) {
    throw new Error("TMDB API sent an error", { cause: error });
  }
}

export const GENRES: Record<number, string> = {
  28: "Action",
  80: "Crime",
  18: "Drama",
  35: "Comedy",
  27: "Horror",
  10752: "War",
  14: "Fantasy",
  36: "History",
  878: "Sci-Fi",
  37: "Western",
  10402: "Music",
  53: "Thriller",
  12: "Adventure",
  16: "Animation",
  10751: "Family",
  9648: "Mystery",
  10749: "Romance",
  99: "Documentary",
  10770: "TV Movie",
};

