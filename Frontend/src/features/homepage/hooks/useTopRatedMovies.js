import { useEffect, useState } from "react";
import { getTopRated } from "../../../api/movieApi";

const useTopRatedMovies = () => {
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getTopRated();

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

export default useTopRatedMovies;