import React from "react";
import UserMenu from "./UserMenu";
import "../style/navbar.scss";
import { RiArrowDownSLine, RiSearchLine } from "@remixicon/react";
import { NavLink } from "react-router";
const Navbar = () => {
  return (
    <nav>
      <div className="left">
        <div className="logo">
          BINGE<span>IT</span>
        </div>
        <div className="links">
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          <NavLink to="/shows">Shows</NavLink>
          <NavLink to="/watchlist">Watchlist</NavLink>
        </div>
      </div>
      <div className="right">
        <div className="search">
          <RiSearchLine />
        </div>
        <div className="user">
          <img src="https://ik.imagekit.io/pgt5y5hyw/luffy.jpg" alt="pfp" />
          <RiArrowDownSLine />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
