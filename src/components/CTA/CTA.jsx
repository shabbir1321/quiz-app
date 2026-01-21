import { useState, useEffect } from "react";
import "./CTA.css";

function CTA() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    academy: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // ✅ AUTO RESET AFTER SUBMIT
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          academy: "",
          message: "",
        });
        setSubmitted(false);
      }, 3000); // 3 seconds

      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <section className="cta-section">
      <span className="cta-badge">For Academies</span>

      <h2 className="cta-title">
        Are you an academy? Partner with us
      </h2>

      <p className="cta-subtitle">
        Offer the best tool to your students and manage their promotional codes
      </p>

      <div className="cta-card">
        {!submitted ? (
          <form className="cta-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Contact name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Garcia"
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@academia.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="600 123 456"
                />
              </div>

              <div className="form-group">
                <label>Academy name *</label>
                <input
                  type="text"
                  name="academy"
                  value={formData.academy}
                  onChange={handleChange}
                  placeholder="Academia Bombers Pro"
                  required
                />
              </div>
            </div>

            <div className="form-group full">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us a bit about your academy and number of students..."
              />
            </div>

            <div className="cta-info">
              <h4>What the partnership includes:</h4>
              <ul>
                <li>Personalized promotional codes for your academy</li>
                <li>Management panel to see code usage</li>
                <li>33% discount for all your students</li>
                <li>Promotional materials and technical support</li>
              </ul>
            </div>

            <button type="submit" className="cta-btn">
              Send Request
            </button>
          </form>
        ) : (
          <div className="cta-success">
            <h3>✅ Request Sent Successfully</h3>
            <p>
              Thank you for contacting OPOMAP.  
              Our team will get back to you shortly.
            </p>
          </div>
        )}
      </div>

      <div className="info">
        <p className="contact">Or contact us directly:</p>
        <div className="details">
          <a href="mailto:academias@opomap.com">
            academias@opomap.com
          </a>
          <a href="tel:+34600123456">
            +34 600 123 456
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
