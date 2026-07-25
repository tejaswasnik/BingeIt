import React from "react";
import Navbar from "../../../components/Navbar/components/Navbar";
import HeroSection from "../../../components/HeroSection";
import "../styles/homepage.scss";
import { RiFireFill } from "@remixicon/react";
import useTrendingMovies from "../hooks/useTrendingMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useActionMovies from "../hooks/useActionMovies";
import useComedyMovies from "../hooks/useComedyMovies";
import CategoryRow from "../../../components/CategoryRow/components/CategoryRow";
const Homepage = () => {
  const { movies: trendingMovies, loading, error } = useTrendingMovies();
  const { movies: topRatedMovies } = useTopRatedMovies();
  const { movies: actionMovies } = useActionMovies();
  const { movies: comedyMovies } = useComedyMovies();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Failed to load movies.</h1>;
  }

  return (
    <div className="homepage">
      <Navbar />
      <HeroSection movies={trendingMovies} />

      {/* ─── Content Rows ─── */}
      <div className="homepage__content">
        <CategoryRow
          title="Trending Right Now"
          icon={<RiFireFill size={18} />}
          movies={trendingMovies}
        />
        <CategoryRow title="Top Rated" movies={topRatedMovies} />
        <CategoryRow title="Action Blockbusters" movies={actionMovies} />
        <CategoryRow title="Comedy Hits" movies={comedyMovies} />
      </div>

      {/* ─── Footer ─── */}
      <footer className="homepage-footer">
        <div className="homepage-footer__brand">
          BINGE<span>IT</span>
        </div>
        <div className="homepage-footer__links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Help Centre</a>
          <a href="#">© 2025 BingeIt, Inc.</a>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
