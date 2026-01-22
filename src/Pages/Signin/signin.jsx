import React from "react";
import "./signin.css";
import { useNavigate } from "react-router-dom";

function Signin() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/test");
  };

  const handleGoogleLogin = () => {
    // Directly redirect to test page (no auth for now)
    navigate("/test");
  };

  return (
    <div className="signup-container">
      <span className="bth"
      onClick={() => navigate('/')}>
        ⬅Back

      </span>
      <div className="signup-card">
        {/* Logo */}
        <div className="log">
          🚒
          </div>

        <h2>OPOMAP</h2>
        <p className="subtitle">Sign in to continue your training</p>

        <form onSubmit={handleSignup} className="signup-form">
          <label>
            Email address
            <input
              type="email"
              placeholder="name@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="********"
              required
            />
          </label>

          <a href="#" className="forgot-password">
            Forgot your password?
          </a>

          <button type="submit" className="primary-btn">
            Sign In
          </button>
        </form>

        <div className="divider">
          <span>Or continue with</span>
        </div>

        <div className="social-buttons">
          <button
            className="social google"
            onClick={handleGoogleLogin}
          >
            Google
          </button>

          <button className="social apple">
            Apple
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signin;
