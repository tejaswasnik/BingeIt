import { useEffect, useState } from "react";
import { getTrendingMovies } from "../../../api/movieApi";

const useTrendingMovies = () => {
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getTrendingMovies();

        setMovies(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  return {
    movies,
    loading,
    error,
  };
};

export default useTrendingMovies;