import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import "../styles/slider.scss";
import { Pagination } from "swiper/modules";
import Slide from "./Slide.jsx";
export default function Slider({ movies }) {
  return (
    <div className="slider-shell">
      <Swiper
        direction={"vertical"}
        slidesPerView={1}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <Slide movie={movie} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
