import { useEffect, useState, useCallback, useRef } from "react";
import { discoverMovies, getGenreList } from "../../../api/movieApi";

const useDiscoverMovies = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [activeGenre, setActiveGenre] = useState(null);
  const observer = useRef(null);

  // Fetch genres on mount
  useEffect(() => {
    async function fetchGenres() {
      try {
        const data = await getGenreList();
        setGenres(data);
      } catch (err) {
        console.error("Failed to load genres:", err);
      }
    }
    fetchGenres();
  }, []);

  // Fetch movies when genre or page changes
  useEffect(() => {
    async function fetchMovies() {
      try {
        if (page === 1) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }
        const data = await discoverMovies(page, activeGenre);
        if (page === 1) {
          setMovies(data.movies);
        } else {
          setMovies((prev) => [...prev, ...data.movies]);
        }
        setTotalPages(data.totalPages);
        setTotalResults(data.totalResults);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }
    fetchMovies();
  }, [page, activeGenre]);

  const loadMore = useCallback(() => {
    if (page < totalPages && !loadingMore) {
      setPage((prev) => prev + 1);
    }
  }, [page, totalPages, loadingMore]);

  const changeGenre = useCallback((genreId) => {
    setActiveGenre(genreId);
    setPage(1);
    setMovies([]);
  }, []);
  const lastMovieRef = useCallback(
    (node) => {
      if (loadingMore) return;

      if (observer.current) {
        observer.current.disconnect();
      }

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && page < totalPages) {
          loadMore();
        }
      });

      if (node) {
        observer.current.observe(node);
      }
    },
    [loadingMore, page, totalPages, loadMore],
  );
  return {
    movies,
    genres,
    loading,
    loadingMore,
    error,
    page,
    totalPages,
    totalResults,
    activeGenre,
    loadMore,
    changeGenre,
    lastMovieRef,
  };
};

export default useDiscoverMovies;
