import React from "react";
import "../styles/slide.scss";
import { RiStarFill,RiPlayFill } from "@remixicon/react";
const Slide = ({ slide }) => {
  return (
    <div className="slide">
      <img src={slide.image} alt={slide.title} />
      <div className="left-gradient">
        <div className="content">
          <div className="title">
            <h1>{slide.title}</h1>
          </div>
          <div className="info">
            <div className="year">
              <span>
                {slide.year}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="director">
              <span>
                {slide.director}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="duration">
              <span>
                {slide.duration}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="rating">
              <span>
                {slide.rating}
                <span className="dot">•</span>
              </span>
            </div>
            <div className="imdb">
              <span className="imdb">
                <RiStarFill />
                {slide.imdb}
              </span>
            </div>
          </div>
          <div className="description">
            <p>{slide.description}</p>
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
