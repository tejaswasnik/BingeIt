import React, { useState, useRef } from "react";
import Navbar from "../../../components/Navbar/components/Navbar";
import "../styles/moviedetails.scss";
import {
  RiArrowLeftSLine,
  RiPlayFill,
  RiMovie2Line,
  RiShareLine,
  RiDownloadLine,
  RiHeartLine,
  RiStarFill,
  RiStarHalfFill,
  RiPlayCircleFill,
  RiThumbUpFill,
  RiThumbDownLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiTv2Line,
} from "@remixicon/react";
import { useParams } from "react-router";
import { useNavigate } from "react-router";
import useMovieDetails from "../hooks/useMovieDetails";

const MovieDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { movie, loading, error } = useMovieDetails(id);

  const [activeServer, setActiveServer] = useState(0);
  const playerRef = useRef(null);

  const scrollToPlayer = () => {
    playerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const servers = [
    {
      id: "vidlink",
      name: "Server 1 (VidLink)",
      url: `https://vidlink.pro/movie/${id}`,
    },
    {
      id: "vidzee",
      name: "Server 2 (VidZee)",
      url: `https://player.vidzee.wtf/embed/movie/${id}`,
    },
    {
      id: "videasy",
      name: "Server 3 (Videasy)",
      url: `https://player.videasy.net/movie/${id}`,
    },
    {
      id: "vidking",
      name: "Server 4 (VidKing)",
      url: `https://www.vidking.net/embed/movie/${id}`,
    },
    {
      id: "vidup",
      name: "Server 5 (VidUP)",
      url: `https://vidup.to/movie/${id}?autoPlay=true`,
    },
  ];
  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Something went wrong.</h1>;
  }

  if (!movie) {
    return <h1>Movie not found.</h1>;
  }
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<RiStarFill key={`full-${i}`} size={14} />);
    }
    if (hasHalf) {
      stars.push(<RiStarHalfFill key="half" size={14} />);
    }
    return stars;
  };

  return (
    <div className="movie-details-page">
      {/* ─── HERO SECTION ─── */}
      <section className="hero">
        <div className="hero__backdrop">
          <img src={movie.backdrop} alt={movie.title} />
          <div className="hero__gradient" />
        </div>

        <div className="hero__nav">
          <Navbar />
        </div>

        <div className="hero__content">
          <button className="hero__back" onClick={() => navigate(-1)}>
            <RiArrowLeftSLine size={22} />
          </button>

          <div className="hero__info-row">
            <div className="hero__poster">
              <img src={movie.poster} alt={`${movie.title} poster`} />
            </div>

            <div className="hero__meta-block">
              <h1 className="hero__title">{movie.title}</h1>

              <div className="hero__meta">
                <span className="hero__tag hero__tag--cert">
                  {movie.certification}
                </span>
                <span className="hero__year">{movie.year}</span>
                <span className="hero__dot">•</span>
                <span className="hero__runtime">{movie.runtime}</span>
                <span className="hero__dot">•</span>
                <div className="hero__rating">
                  <RiStarFill size={14} className="hero__star" />
                  <span>{movie.rating}</span>
                </div>
              </div>

              <div className="hero__genres">
                {movie.genre.map((g) => (
                  <span key={g} className="hero__genre-tag">
                    {g}
                  </span>
                ))}
              </div>

              <div className="hero__actions">
                <button
                  className="hero__btn hero__btn--play"
                  id="play-btn"
                  onClick={scrollToPlayer}
                >
                  <RiPlayFill size={18} />
                  Play Movie
                </button>
                <button
                  className="hero__btn hero__btn--trailer"
                  id="trailer-btn"
                  onClick={() => {
                    if (movie.trailer) {
                      window.open(
                        movie.trailer,
                        "_blank",
                        "noopener,noreferrer",
                      );
                    }
                  }}
                >
                  <RiMovie2Line size={18} /> Trailer
                </button>
                <div className="hero__icon-actions">
                  <button className="hero__icon-btn" aria-label="Favourite">
                    <RiHeartLine size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SYNOPSIS ─── */}
      <section className="synopsis" id="synopsis-section">
        <div className="synopsis__left">
          <h2 className="section-heading">Synopsis</h2>
          <p className="synopsis__text">{movie.synopsis}</p>
        </div>
        <div className="synopsis__right">
          <div className="synopsis__director">
            <span className="synopsis__label">Directed by</span>
            <h3 className="synopsis__director-name">{movie.director}</h3>
          </div>
          <div className="synopsis__cast">
            <span className="synopsis__label">Top Cast</span>
            <div className="synopsis__cast-avatars">
              {movie.cast.map((member) => (
                <div className="synopsis__cast-member" key={member.name}>
                  <img src={member.avatar} alt={member.name} />
                  <span className="synopsis__cast-name">{member.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ─── STREAMING PLAYER SECTION ─── */}
      <section className="player-section" ref={playerRef} id="player-section">
        <div className="player-section__header">
          <div className="player-section__heading-wrap">
            <h2 className="section-heading">Stream Movie</h2>
            <span className="player-section__subtext">
              Select a server below if your video does not load
            </span>
          </div>

          <div className="player-section__servers">
            {servers.map((server, idx) => (
              <button
                key={server.id}
                className={`player-section__server-btn ${
                  activeServer === idx
                    ? "player-section__server-btn--active"
                    : ""
                }`}
                onClick={() => setActiveServer(idx)}
              >
                <RiTv2Line size={16} />
                <span>{server.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="player-section__container">
          <iframe
            key={servers[activeServer].id}
            src={servers[activeServer].url}
            title={`Movie Player - ${servers[activeServer].name}`}
            className="player-section__iframe"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
        </div>
      </section>
      {/* ─── FOOTER ─── */}
      <footer className="details-footer">
        <div className="details-footer__brand">
          BINGE<span>IT</span>
        </div>
        <div className="details-footer__links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
          <a href="#">© 2025 BingeIt</a>
        </div>
      </footer>
    </div>
  );
};

export default MovieDetails;
