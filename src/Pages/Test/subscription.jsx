import "./subscription.css";

function Subscription() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {
      plan: "Free",
    };

  return (
    <div className="subscription-page">
      {/* HEADER */}
      <div className="subscription-container">
      <h1 className="subscription-title">Subscription Plans</h1>
      <p className="subscription-subtitle">
        Choose the plan that best fits your needs
      </p>

      {/* ACADEMY BANNER */}
      <div className="academy-banner">
        <div className="academy-left">
          <span className="academy-icon">👥</span>
          <div>
            <h4>
              Coming with an academy? <span className="discount">-33% OFF</span>
            </h4>
            <p>
              If you belong to a partner academy, you can access the Monthly plan
              for just <strong>₹199/month</strong>.
            </p>
          </div>
        </div>

        <div className="academy-actions">
          <button className="primary">Yes, I have a code</button>
          <button className="secondary">No</button>
        </div>
      </div>

      {/* PLANS */}
      <div className="plans-grid">
        {/* FREE */}
        <div className="plan-card">
          <div className="plan-icon">🛡️</div>
          <h3>Free</h3>
          <p className="price">
            ₹0 <span>/ forever</span>
          </p>
          <p className="plan-desc">Perfect to get started</p>

          <ul>
            <li>✔ Limited access to questions</li>
            <li>✔ Basic practice mode</li>
            <li>✔ Core modules</li>
            <li>✖ Exams & analytics</li>
          </ul>

          <button className="disabled-btn">Current Plan</button>
        </div>

        {/* MONTHLY */}
        <div className="plan-card popular">
          <span className="badge-popular">Popular</span>
          <div className="plan-icon">⚡</div>
          <h3>Monthly</h3>
          <p className="price">
            ₹299 <span>/ month</span>
          </p>
          <p className="plan-desc">Maximum flexibility</p>

          <ul>
            <li>✔ Unlimited questions</li>
            <li>✔ Practice & Exam modes</li>
            <li>✔ All modules</li>
            <li>✔ Detailed statistics</li>
            <li>✔ No ads</li>
          </ul>

          <button className="primary-btn">Subscribe</button>
        </div>

        {/* ANNUAL */}
        <div className="plan-card">
          <span className="badge-save">Save 20%</span>
          <div className="plan-icon">👑</div>
          <h3>Annual</h3>
          <p className="price">
            ₹2999 <span>/ year</span>
          </p>
          <p className="plan-desc">Best value</p>

          <ul>
            <li>✔ Everything in Monthly</li>
            <li>✔ Real exam simulations</li>
            <li>✔ Exclusive material</li>
            <li>✔ Priority support</li>
            <li>✔ Early access to features</li>
          </ul>

          <button className="dark-btn">Subscribe</button>
        </div>
      </div>

      {/* BENEFITS */}
      <div className="benefits-grid">
        <div className="benefit-card">
          <span>⚡</span>
          <h4>Flexible cancellation</h4>
          <p>Cancel anytime without penalties</p>
        </div>

        <div className="benefit-card">
          <span>🔁</span>
          <h4>Constant updates</h4>
          <p>New questions and features weekly</p>
        </div>

        <div className="benefit-card">
          <span>🤝</span>
          <h4>Dedicated support</h4>
          <p>Experts always available to help</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="faq">
        <h3>Frequently Asked Questions</h3>

        <div className="faq-grid">
          <div>
            <h4>How does the promo code work?</h4>
            <p>
              If you belong to a partner academy, you can apply the code to get a
              discounted monthly plan.
            </p>
          </div>

          <div>
            <h4>Can I change plans later?</h4>
            <p>
              Yes, you can upgrade or downgrade your plan anytime from your
              profile.
            </p>
          </div>

          <div>
            <h4>What happens if I cancel?</h4>
            <p>
              You will keep access until the end of your billing cycle.
            </p>
          </div>

          <div>
            <h4>Is there a discount on annual plans?</h4>
            <p>
              Yes, the annual plan saves you approximately 20% compared to
              monthly billing.
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Subscription;
