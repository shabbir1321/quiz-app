import "./prep.css";
import { useNavigate } from "react-router-dom";

function Prep() {
  const navigate = useNavigate();

  const handleAccess = () => {
    navigate("/signin"); // redirect to sign up / sign in page
  };

  return (
    <section className="prep-wrapper">
      <div className="prep-card">
        <h2 className="prep-title">Start preparing today</h2>

        <p className="prep-subtitle">
          Join thousands of exam candidates already training with OPOMAP
        </p>

        <button className="prep-btn" onClick={handleAccess}>
          <span className="icon">⚡</span>
          Access Platform
          <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
}

export default Prep;
