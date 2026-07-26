export const transformMovieDetails = (movie, credits, trailer) => {
  const director = credits.crew.find((member) => member.job === "Director");

  const writers = credits.crew.filter(
    (member) =>
      member.job === "Writer" ||
      member.job === "Screenplay" ||
      member.job === "Story",
  );

  const producers = credits.crew.filter((member) => member.job === "Producer");

  return {
    id: movie.id,

    title: movie.title,

    backdrop: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,

    poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,

    synopsis: movie.overview,

    rating: movie.vote_average,

    runtime: movie.runtime,

    year: movie.release_date?.split("-")[0] ?? "N/A",

    trailer: trailer,
    genre: movie.genres.map((g) => g.name),

    director: director?.name ?? "Unknown Director",

    writers: writers.map((writer) => writer.name),

    producers: producers.map((producer) => producer.name),
    cast: credits.cast.slice(0, 10).map((actor) => ({
      id: actor.id,
      name: actor.name,
      character: actor.character,
      avatar: actor.profile_path
        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
        : null,
    })),
  };
};
