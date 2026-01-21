import { useEffect, useState } from "react";
import "./profile.css";

function Profile() {
  const [progress, setProgress] = useState({});
  const [stats, setStats] = useState({
    totalTests: 0,
    avgScore: 0,
    bestCategory: "-",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("progress")) || {};
    setProgress(data);
    calculateStats(data);
  }, []);

  const calculateStats = (data) => {
    let totalExams = 0;
    let totalPassed = 0;
    let categoryPassCount = {};

    Object.entries(data).forEach(([category, topics]) => {
      Object.values(topics).forEach((t) => {
        totalExams += t.exam;
        totalPassed += t.passed;

        if (t.passed > 0) {
          categoryPassCount[category] =
            (categoryPassCount[category] || 0) + t.passed;
        }
      });
    });

    const avgScore =
      totalExams > 0 ? Math.round((totalPassed / totalExams) * 100) : 0;

    const bestCategory =
      Object.entries(categoryPassCount).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      "-";

    setStats({
      totalTests: totalExams,
      avgScore,
      bestCategory: formatText(bestCategory),
    });
  };

  const formatText = (text) =>
    text
      ? text.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())
      : "-";

  return (
    <div className="profile-page">
      {/* USER CARD */}
      <div className="profile-card">
        <div className="profile-left">
          <div className="avatar">👤</div>
        </div>

        <div className="profile-right">
          <h2>User Google</h2>
          <p className="email">user@gmail.com</p>

          <p className="member">
            📅 Member since <strong>January 2025</strong>
          </p>

          

          <button className="edit-btn">Edit Profile</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-section">
        <h3>Statistics</h3>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="icon">🎯</span>
            <p className="label">Tests Completed</p>
            <h2>{stats.totalTests}</h2>
          </div>

          <div className="stat-card">
            <span className="icon">🏆</span>
            <p className="label">Average Score</p>
            <h2>{stats.avgScore}%</h2>
          </div>

          <div className="stat-card">
            <span className="icon">🔥</span>
            <p className="label">Best Category</p>
            <h2>{stats.bestCategory}</h2>
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="achievements-section">
        <h3>Achievements</h3>

        <div className="achievements-grid">
          <div className="achievement-card active">
            <span className="emoji">🎯</span>
            <p>First Test</p>
          </div>

          <div className="achievement-card active">
            <span className="emoji">🔟</span>
            <p>10 Tests Completed</p>
          </div>

          <div className="achievement-card active">
            <span className="emoji">💯</span>
            <p>Perfect Score</p>
          </div>

          <div className="achievement-card locked">
            <span className="emoji">📅</span>
            <p>Active Week</p>
          </div>

          <div className="achievement-card active">
            <span className="emoji">🗺️</span>
            <p>Geography Master</p>
          </div>

          <div className="achievement-card locked">
            <span className="emoji">🔥</span>
            <p>Fire Expert</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
