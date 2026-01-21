import React, { useState } from "react";
import NavBar from "./navbar";
import Home from "./home";
import Module from "./module";
import Quiz from "./quiz";
import Profile from "./profile";
import Subscription from "./subscription";
import "./test.css";

function Test() {
  const [section, setSection] = useState("home");
  const [category, setCategory] = useState(null);
  const [topic, setTopic] = useState(null);
  const [mode, setMode] = useState(null); // practice | exam

  // Home → Core / Web
  const handleStartModule = (cat) => {
    setCategory(cat);
    setSection("module");
  };

  // Module → Practice
  const handleStartPractice = (cat, top) => {
    setCategory(cat);
    setTopic(top);
    setMode("practice");
    setSection("quiz");
  };

  // Module → Exam
  const handleStartExam = (cat, top) => {
    setCategory(cat);
    setTopic(top);
    setMode("exam");
    setSection("quiz");
  };

  return (
    <div className="test-page">
      {/* NAVBAR */}
      <NavBar section={section} setSection={setSection} />

      {/* CONTENT */}
      <main className="test-content">
        <div className="section-container">
          {section === "home" && (
            <Home onStartModule={handleStartModule} />
          )}

          {section === "module" && (
            <Module
              category={category}
              onStartPractice={handleStartPractice}
              onStartExam={handleStartExam}
              onBack={() => setSection("home")}
            />
          )}

          {section === "quiz" && (
            <Quiz
              category={category}
              topic={topic}
              mode={mode}
              onBack={() => setSection("module")}
            />
          )}

          {section === "profile" && <Profile />}
          {section === "subscription" && <Subscription />}
        </div>
      </main>
    </div>
  );
}

export default Test;
