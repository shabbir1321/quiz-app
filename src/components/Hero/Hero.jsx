import "./Hero.css";
import { NavLink,useNavigate }from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const goToSignin = () => {
    navigate("/signin");
  };

  return (
    <section className="hero">

      {/* LOGO */}
      <div className="hero-logo">
        <span className="hero-logo-icon">🔥</span>
        <span className="hero-logo-text">OPOMAP</span>
      </div>

      {/* BADGE */}
      <div className="badg">
        🎇 Leading platform for firefighter exams
      </div>

      {/* HEADLINE */}
      <h1>
        Prepare for your exams <br />
        <span>intelligently</span>
      </h1>

      {/* SUBTEXT */}
      <p>
        Interactive maps, official questions and exam simulations.
        Everything you need to pass firefighter exams in one platform.
      </p>

      {/* CTA BUTTONS */}
      <div className="hero-buttons">
        <button className="primary" onClick={goToSignin}>
          Access Platform
        </button>

        <button className="secondary">
          Discover More <i className="fi fi-ts-angle-small-right"></i>
        </button>
      </div>

    </section>
  );
}

export default Hero;
