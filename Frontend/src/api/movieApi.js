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

export const discoverMovies = async (page = 1, genreId = null) => {
  const params = {
    sort_by: "popularity.desc",
    page,
  };
  if (genreId) {
    params.with_genres = genreId;
  }
  const response = await api.get("/discover/movie", { params });
  return {
    movies: response.data.results.map(transformMovie),
    totalPages: response.data.total_pages,
    totalResults: response.data.total_results,
  };
};

export const getGenreList = async () => {
  const response = await api.get("/genre/movie/list");
  return response.data.genres;
};

export const getMovieDetails = async (movieId) => {
  const [movieRes, creditsRes] = await Promise.all([
    api.get(`/movie/${movieId}`),
    api.get(`/movie/${movieId}/credits`),
  ]);
  console.log(movieRes.data);
  const trailer = await getMovieTrailer(movieId);
  return transformMovieDetails(movieRes.data, creditsRes.data, trailer);
};

export const getPopularMovies = async (page = 1) => {
  const response = await api.get("/movie/popular", {
    params: {
      page,
    },
  });

  return {
    movies: response.data.results.map(transformMovieCard),
    currentPage: response.data.page,
    totalPages: response.data.total_pages,
  };
};

export const getMovieTrailer = async (movieId) => {
  const response = await api.get(`/movie/${movieId}/videos`);
  const trailers = response.data.results.filter(
    (video) => video.type === "Trailer" && video.site === "YouTube",
  );
  return trailers.length > 0
    ? `https://www.youtube.com/watch?v=${trailers[0].key}`
    : null;
};

export const searchAll = async (query, page) => {
  const response = await api.get("/search/multi", {
    params: {
      query,
      page,
    }
  })
};
