import React from 'react';
import { NavLink } from 'react-router';
import { RiStarFill, RiPlayCircleFill } from '@remixicon/react';
import "../styles/moviecard.scss"
const MovieCard = ({ movie }) => {
    return (
        <NavLink to={`/movie/${movie.id}`} className="movie-card" id={`movie-card-${movie.id}`}>
            <div className="movie-card__poster">
                <img src={movie.poster} alt={movie.title} loading="lazy" />
                {movie.badge && (
                    <span
                        className={`movie-card__badge movie-card__badge--${movie.badge.toLowerCase()}`}
                    >
                        {movie.badge}
                    </span>
                )}
                <div className="movie-card__rating-badge">
                    <RiStarFill size={10} />
                    <span>{movie.rating}</span>
                </div>
                <div className="movie-card__hover-overlay">
                    <RiPlayCircleFill size={40} />
                </div>
            </div>
            <div className="movie-card__info">
                <span className="movie-card__title">{movie.title}</span>
                <span className="movie-card__year">{movie.year}</span>
            </div>
        </NavLink>
    );
};

export default MovieCard;
