import "./Partners.css";

function Partners() {
  return (
    <section className="partners">
      <span className="partners-badge">Partner Academies</span>

      <h2>We work with the best academies</h2>
      <p className="partners-subtext">
        Exclusive discounts for partner academy students
      </p>

      <div className="partners-logos">
        {/* Card 1 */}
        <div className="logo-box">
          <div className="logo-header">
            <div className="icon-box">🏫</div>
            <span className="verified">Verified</span>
          </div>

          <h4>Acadèmia Bombers BCN</h4>
          <p className="city">Barcelona</p>

          <div className="students">
            <span>👤</span>
            <p>250+ students</p>
          </div>

          <span className="coupon">BOMBERSBC</span>
        </div>

        {/* Card 2 */}
        <div className="logo-box">
          <div className="logo-header">
            <div className="icon-box">🏫</div>
            <span className="verified">Verified</span>
          </div>

          <h4>Oposicions Catalunya</h4>
          <p className="city">Girona</p>

          <div className="students">
            <span>👤</span>
            <p>180+ students</p>
          </div>

          <span className="coupon">OPCAT25</span>
        </div>

        {/* Card 3 */}
        <div className="logo-box">
          <div className="logo-header">
            <div className="icon-box">🏫</div>
            <span className="verified">Verified</span>
          </div>

          <h4>Forma't Emergències</h4>
          <p className="city">Tarragona</p>

          <div className="students">
            <span>👤</span>
            <p>320+ students</p>
          </div>

          <span className="coupon">FORMATEMER</span>
        </div>

        {/* Card 4 */}
        <div className="logo-box">
          <div className="logo-header">
            <div className="icon-box">🏫</div>
            <span className="verified">Verified</span>
          </div>

          <h4>Acadèmia SPEIS</h4>
          <p className="city">Lleida</p>

          <div className="students">
            <span>👤</span>
            <p>150+ students</p>
          </div>

          <span className="coupon">SPEISLLEI</span>
        </div>
      </div>
       <div className="discount-box">
    <div className="discount-left">
      <div className="discount-icon">🛡️</div>
      <div>
        <h4>Special academy discount</h4>
        <p>
          Your students will only pay
          <span> €6.66/month </span>
          instead of €9.99
        </p>
      </div>
    </div>

    <button className="partner-btn">
      Become a Partner →
    </button>
  </div>
    </section>
  );
}

export default Partners;
