import "./Features.css";

function Features() {
  return (
    <section className="features">
      <span >Features</span>
      <h2>Everything you need to succeed</h2>
      <p>A complete platform designed specifically for firefighter exam candidates</p>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon blue">
            📘
          </div>
          <h3>Interactive Maps</h3>
          <p>
            Learn geography with real and interactive maps. Rivers, mountains,
            cities and much more.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon purple">
            🧠
          </div>
          <h3>Smart Practice Mode</h3>
          <p>
            Immediate feedback and repetition until mastering each question.
            Build muscle memory.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon red">
            🎯
          </div>
          <h3>Exam Simulations</h3>
          <p>
            Practice with official firefighter exam questions.
            Simulate the real exam.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon green">
            📈
          </div>
          <h3>Progress Tracking</h3>
          <p>
            Track your learning progress and improve your weak areas
            effectively.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon orange">
            📚
          </div>
          <h3>Study Resources</h3>
          <p>
            Access curated study materials tailored for firefighter exams.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon yellow">
            👥
          </div>
          <h3>Expert Support</h3>
          <p>
            Get guidance and support from experienced instructors anytime.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Features;
