import "./NavBar.css";
import { NavLink,useNavigate } from "react-router-dom";

function NavBar({ section, setSection }) {
  const navigate = useNavigate();
  return (
    <header className="test-navbar">
      <div className="logo"
      onClick={() => navigate('/')}>
        🚒 <span>OPOMAP</span></div>

      <nav className="nav-links">
        <span
          className={section === "home" ? "active" : ""}
          onClick={() => setSection("home")}
        >
          Home
        </span>

        <span
          className={section === "profile" ? "active" : ""}
          onClick={() => setSection("profile")}
        >
          Profile
        </span>

        <span
          className={section === "subscription" ? "active" : ""}
          onClick={() => setSection("subscription")}
        >
          Subscription
        </span>

        <button className="logout"
        onClick={() => navigate('/signin')}>
          ↩
        </button>

        
      </nav>
    </header>
  );
}

export default NavBar;
