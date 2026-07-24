import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import "../styles/slider.scss";
import slides from "../components/slides.js";
import { Pagination } from "swiper/modules";
import Slide from "./Slide.jsx";
export default function Slider() {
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
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Slide slide={slide} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
