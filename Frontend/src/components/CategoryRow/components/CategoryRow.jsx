import React from "react";
import "../styles/categoryrow.scss";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import MovieCard from "../../MovieCard/components/MovieCard";

const CategoryRow = ({ title, icon, movies = [] }) => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="category-row">
      <div className="category-row__header">
        <h2 className="category-row__title">
          {icon && <span className="category-row__icon">{icon}</span>}
          {title}
        </h2>
        <div className="category-row__arrows">
          <button
            className="category-row__arrow"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            <RiArrowLeftSLine size={20} />
          </button>
          <button
            className="category-row__arrow"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            <RiArrowRightSLine size={20} />
          </button>
        </div>
      </div>
      <div className="category-row__scroll" ref={scrollRef}>
        {movies?.map((movie) => (
          <MovieCard key={movie.id || movie._id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default CategoryRow;
