import React from "react";
import "../styles/slide.scss";
import { RiStarFill,RiPlayFill } from "@remixicon/react";
const Slide = ({ movie }) => {
  return (
    <div className="slide">
      <img src={movie.image} alt={movie.title} />
      <div className="left-gradient">
        <div className="content">
          <div className="title">
            <h1>{movie.title}</h1>
          </div>
          <div className="info">
            <div className="year">
              <span>
                {movie.year}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="director">
              <span>
                {movie.director}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="duration">
              <span>
                {movie.duration}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="rating">
              <span>
                {movie.rating}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="imdb">
              <span className="imdb">
                <RiStarFill />
                {movie.imdb}
              </span>
            </div>
          </div>
          <div className="description">
            <p>{movie.description}</p>
          </div>
        <div className="btns">
          <button className="play"><RiPlayFill /></button>
          <button className="more-details">More Details</button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Slide;
