import React from "react";
import Slider from "../components/Slider/components/Slider";
const HeroSection = ({ movies }) => {
  return (
    <div>
      <Slider movies={movies} />
    </div>
  );
};

export default HeroSection;
