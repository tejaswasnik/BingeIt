import React, { useState } from "react";
import Navbar from "../../../../components/Navbar/components/Navbar";
import "../styles/register.scss";
import { NavLink } from "react-router";
import {
  RiMailLine,
  RiLock2Line,
  RiUser3Line,
  RiEyeLine,
  RiEyeOffLine,
  RiCheckLine,
} from "@remixicon/react";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="register-page-wrapper">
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
      <div className="register-container">
        <div className="top">
          <div className="access">
            <p>free access</p>
          </div>
          <div className="heading">
            <h1>Create Account</h1>
          </div>
          <div className="tagline">
            <p>
              Unlock unlimited movies, series, and originals — no ads, ever.
            </p>
          </div>
        </div>
        <div className="form-wrapper">
          <form action="#">
            <div className="inputs">
              {/* Full Name */}
              <div className="form-input">
                <label htmlFor="register-name">Full Name</label>
                <div className="input-wrapper">
                  <RiUser3Line className="icon" />
                  <input
                    type="text"
                    id="register-name"
                    name="name"
                    placeholder="Denis Villeneuve"
                    autoComplete="name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="form-input">
                <label htmlFor="register-email">Email Address</label>
                <div className="input-wrapper">
                  <RiMailLine className="icon" />
                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-input">
                <label htmlFor="register-password">Password</label>
                <div className="input-wrapper">
                  <RiLock2Line className="icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="register-password"
                    name="password"
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <RiEyeOffLine className="eye-icon" />
                    ) : (
                      <RiEyeLine className="eye-icon" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="form-input">
                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>
                <div className="input-wrapper">
                  <RiLock2Line className="icon" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="register-confirm-password"
                    name="confirmPassword"
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <RiEyeOffLine className="eye-icon" />
                    ) : (
                      <RiEyeLine className="eye-icon" />
                    )}
                  </button>
                </div>
              </div>
            </div>


            {/* Submit */}
            <div className="btns">
              <button type="submit" id="register-submit-btn">
                CREATE ACCOUNT
              </button>
            </div>
          </form>
        </div>

        <div className="divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        <div className="sign-in-link">
          <p>Already have an account?</p>
          <NavLink to="/login">Sign In</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Register;
