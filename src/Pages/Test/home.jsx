import "./home.css";

function Home({ onStartModule }) {
  return (
    <>
      <div className="center-header">
        <div className="icon">🚒</div>
        <h1>OPOMAP</h1>
        <p>Choose a category to start training</p>
      </div>

      <div className="cards">
        <div className="test-card">
          <div className="card-icon red">💻</div>
          <h3>Core Programming</h3>
          <p>Build strong programming fundamentals and logic</p>
          <button onClick={() => onStartModule("coreProgramming")}>
            Start Test
          </button>
        </div>

        <div className="test-card">
          <div className="card-icon orange">🌐</div>
          <h3>Web Development</h3>
          <p>Frontend, backend, and real-world web concepts</p>
          <button onClick={() => onStartModule("webDevelopment")}>
            Start Test
          </button>
        </div>
      </div>

      <div className="bottom-banner">
        <span>👨‍🚒</span>
        <div>
          <h4>Stay Prepared!</h4>
          <p>Complete training modules to improve your skills</p>
        </div>
      </div>
    </>
  );
}

export default Home;
