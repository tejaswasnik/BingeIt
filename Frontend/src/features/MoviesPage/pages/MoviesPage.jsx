import React, { useRef } from "react";
import { NavLink } from "react-router";
import Navbar from "../../../components/Navbar/components/Navbar";
import MovieCard from "../../../components/MovieCard/components/MovieCard";
import useDiscoverMovies from "../hooks/useDiscoverMovies";
import {
  RiStarFill,
  RiFilmFill,
  RiGridFill,
  RiListUnordered,
  RiLoader4Line,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiMovieFill,
  RiClapperboardFill,
  RiCalendarLine,
} from "@remixicon/react";
import "../styles/moviespage.scss";

const GENRE_FILTERS = [
  { id: null, name: "All" },
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 36, name: "Biography" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
];

const MoviesPage = () => {
  const {
    movies,
    loading,
    loadingMore,
    error,
    totalResults,
    activeGenre,
    page,
    totalPages,
    loadMore,
    changeGenre,
    lastMovieRef,
  } = useDiscoverMovies();

  const genreScrollRef = useRef(null);

  const scrollGenres = (direction) => {
    if (genreScrollRef.current) {
      genreScrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  const uniqueGenreCount = new Set(movies.flatMap((m) => m.genreIds || []))
    .size;

  return (
    <div className="movies-page">
      <Navbar />

      {/* ─── Hero Section ─── */}
      <header className="movies-page__hero">
        <div className="movies-page__hero-bg" />
        <div className="movies-page__hero-content">
          <div className="movies-page__hero-left">
            <span className="movies-page__breadcrumb">
              <span className="movies-page__breadcrumb-dot" />
              Catalogue
            </span>
            <h1 className="movies-page__title">MOVIES</h1>
            <p className="movies-page__subtitle">
              Explore{" "}
              {totalResults > 0
                ? `${Math.floor(totalResults / 1000)}K+`
                : "36+"}{" "}
              titles across every genre
            </p>
          </div>
          <div className="movies-page__hero-stats">
            <div className="movies-page__stat">
              <span className="movies-page__stat-value">36+</span>
              <span className="movies-page__stat-label">
                <RiFilmFill size={12} /> Genres
              </span>
            </div>
            <div className="movies-page__stat">
              <span className="movies-page__stat-value">14</span>
              <span className="movies-page__stat-label">
                <RiCalendarLine size={12} /> New Weekly
              </span>
            </div>
            <div className="movies-page__stat">
              <span className="movies-page__stat-value">6</span>
              <span className="movies-page__stat-label">
                <RiClapperboardFill size={12} /> Exclusives
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Filters ─── */}
      <section className="movies-page__filters">
        <div className="movies-page__genre-row">
          <div className="movies-page__genre-scroll" ref={genreScrollRef}>
            {GENRE_FILTERS.map((genre, i) => (
              <button
                key={`${genre.name}-${i}`}
                className={`movies-page__genre-pill ${
                  activeGenre === genre.id
                    ? "movies-page__genre-pill--active"
                    : ""
                }`}
                onClick={() => changeGenre(genre.id)}
              >
                {genre.name}
              </button>
            ))}
          </div>
        </div>
        <div className="movies-page__view-controls">
          <span className="movies-page__results-label">All Titles</span>
          <div className="movies-page__view-toggle">
            <button className="movies-page__view-btn movies-page__view-btn--active">
              <RiGridFill size={16} />
            </button>
            <button className="movies-page__view-btn">
              <RiListUnordered size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ─── Movie Grid ─── */}
      <main className="movies-page__content">
        {loading ? (
          <div className="movies-page__loading">
            <RiLoader4Line size={32} className="movies-page__spinner" />
            <span>Discovering movies...</span>
          </div>
        ) : error ? (
          <div className="movies-page__error">
            <p>Failed to load movies. Please try again.</p>
          </div>
        ) : (
          <>
            <div className="movies-page__grid">
              {movies.map((movie, index) => {
                const isLastMovie = index === movies.length - 1;

                return (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    ref={isLastMovie ? lastMovieRef : null}
                  />
                );
              })}
            </div>
          </>
        )}
      </main>

      {/* ─── Footer ─── */}
      <footer className="movies-page__footer">
        <div className="movies-page__footer-brand">
          BINGE<span>IT</span>
        </div>
        <div className="movies-page__footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Help Centre</a>
          <a href="#">© 2025 BingeIt, Inc.</a>
        </div>
      </footer>
    </div>
  );
};

export default MoviesPage;
