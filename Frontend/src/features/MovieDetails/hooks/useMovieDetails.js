import { useEffect, useState } from "react";
import { getMovieDetails } from "../../../api/movieApi";

const useMovieDetails = (movieId) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError(null);

      try {
        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  return { movie, loading, error };
};

export default useMovieDetails;