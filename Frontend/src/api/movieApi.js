import api from "./axios";
import { transformMovie } from "./movieService";
import { transformMovieDetails } from "../features/MovieDetails/transformers/movieDetials.transformer";
export const getTrendingMovies = async () => {
  const response = await api.get("/trending/movie/week");

  return response.data.results.map(transformMovie);
};

export const getTopRated = async () => {
  const response = await api.get("/movie/top_rated");
  return response.data.results.map(transformMovie);
};

export const getActionMovies = async () => {
  const response = await api.get("/discover/movie", {
    params: {
      with_genres: 28,
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data.results.map(transformMovie);
};
export const getComedyMovies = async () => {
  const response = await api.get("/discover/movie", {
    params: {
      with_genres: 35,
      sort_by: "popularity.desc",
      page: 1,
    },
  });

  return response.data.results.map(transformMovie);
};

export const getMovieDetails = async (movieId) => {
  const [movieRes, creditsRes] = await Promise.all([
    api.get(`/movie/${movieId}`),
    api.get(`/movie/${movieId}/credits`),
  ]);
  console.log(creditsRes.data);
  return transformMovieDetails(movieRes.data, creditsRes.data);
};
