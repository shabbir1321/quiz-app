import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-icon">🔥</span>
          <h3>OPOMAP</h3>
        </div>

        <p className="footer-tagline">
          The leading platform for firefighter exam preparation
        </p>

        <div className="footer-links">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy</a>
          <a href="#">Contact</a>
        </div>

        <p className="footer-copy">
          © 2025 OPOMAP. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
