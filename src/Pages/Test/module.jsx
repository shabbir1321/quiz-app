import "./module.css";

const MODULES = {
  coreProgramming: [
    {
      key: "programmingLogic",
      title: "Programming Logic",
      desc: "Conditions, loops, and problem-solving fundamentals",
    },
    {
      key: "oops",
      title: "OOP Concepts",
      desc: "Classes, objects, inheritance, and polymorphism",
    },
  ],

  webDevelopment: [
    {
      key: "htmlCss",
      title: "HTML & CSS",
      desc: "Structure, styling, and responsive layouts",
    },
    {
      key: "javascriptDom",
      title: "JavaScript & DOM",
      desc: "DOM manipulation and browser events",
    },
    {
      key: "react",
      title: "React Basics",
      desc: "Components, hooks, and state management",
    },
  ],
};

function Module({ category, onStartPractice, onStartExam, onBack }) {
  const modules = MODULES[category] || [];

  const getTitle = () => {
    if (category === "coreProgramming") return "Core Programming";
    if (category === "webDevelopment") return "Web Development";
    return "";
  };

  return (
    <>
      {/* BACK */}
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      {/* HEADER */}
      <div className="module-header">
        <h2>{getTitle()}</h2>
        <p>Select a module to start training</p>
      </div>

      {/* MODULE CARDS */}
      <div className="module-cards">
        {modules.map((mod) => (
          <div className="module-card" key={mod.key}>
            <h3>{mod.title}</h3>
            <p>{mod.desc}</p>

            <div className="module-actions">
              <button
                className="practice-btn"
                onClick={() =>
                  onStartPractice(category, mod.key)
                }
              >
                Practice
              </button>

              <button
                className="exam-btn"
                onClick={() =>
                  onStartExam(category, mod.key)
                }
              >
                Exam
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="bottom-banner module-banner">
        <span>👨‍🚒</span>
        <div>
          <h4>Stay Prepared!</h4>
          <p>Practice consistently to master tech concepts</p>
        </div>
      </div>
    </>
  );
}

export default Module;
