export const transformMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  description: movie.overview,
  image: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,
  poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
  rating: movie.vote_average,
  year: movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A",
});