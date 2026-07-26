export const transformSearchResults = (items) => {
  return items.map((item) => ({
    id: item.id,
    title: item.title || item.name,
    posterPath: item.poster_path,
    releaseDate: item.release_date || item.first_air_date,
    voteAverage: item.vote_average,
    year : item.release_date ? item.release_date.split("-")[0] : item.first_air_date ? item.first_air_date.split("-")[0] : "N/A",
  }));
};
