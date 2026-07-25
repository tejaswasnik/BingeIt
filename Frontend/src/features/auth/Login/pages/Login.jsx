import React from "react";
import Navbar from "../../../../components/Navbar/components/Navbar";
import "../styles/login.scss";
import { NavLink } from "react-router";
import { RiMailLine, RiLock2Line } from "@remixicon/react";

const Login = () => {
  return (
    <div className="page-wrapper">
      <div className="background">
        <div className="black-gradient"></div>
        <img
          src="https://ik.imagekit.io/pgt5y5hyw/backdrop.png"
          alt="backdrop"
        />
      </div>
      <nav>
        <Navbar />
      </nav>
      <div className="container">
        <div className="top">
          <div className="access">
            <p>member access</p>
          </div>
          <div className="heading">
            <h1>Sign In</h1>
          </div>
          <div className="tagline">
            <p>Continue your cinematic journey. Thousands of titles await.</p>
          </div>
        </div>
        <div className="form-wrapper">
          <form action="#">
            <div className="inputs">
              <div className="form-input">
                <label htmlFor="login-email">Email Address</label>
                <div className="input-wrapper">
                  <RiMailLine className="icon" />
                  <input
                    type="email"
                    id="login-email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>
              <div className="form-input">
                <label htmlFor="login-password">Password</label>
                <div className="input-wrapper">
                  <RiLock2Line className="icon" />
                  <input
                    type="password"
                    id="login-password"
                    name="password"
                    placeholder="Your password"
                    autoComplete="current-password"
                  />
                </div>
              </div>
            </div>
            <div className="forgot-password">
              <NavLink to="/forgot-password">Forgot password?</NavLink>
            </div>
            <div className="btns">
              <button type="submit" id="login-submit-btn">SIGN IN</button>
            </div>
          </form>
        </div>
        <div className="divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>
        <div className="create-account">
          <p>New to BingeIt?</p>
          <NavLink to="/register">Create a free account</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Login;
