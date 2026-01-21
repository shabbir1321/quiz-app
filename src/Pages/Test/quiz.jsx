import { useEffect, useState } from "react";
import questions from "./question";
import "./quiz.css";

const EXAM_TIME = 30;

// helper to store progress
const updateProgress = (category, topic, mode, passed = false) => {
  const data = JSON.parse(localStorage.getItem("progress")) || {};

  data[category] = data[category] || {};
  data[category][topic] = data[category][topic] || {
    practice: 0,
    exam: 0,
    passed: 0,
  };

  data[category][topic][mode] += 1;
  if (passed) data[category][topic].passed += 1;

  localStorage.setItem("progress", JSON.stringify(data));
};

function Quiz({ category, topic, mode, onBack }) {
  const questionSet = questions?.[category]?.[topic] || [];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showNext, setShowNext] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(EXAM_TIME);
  const [examEnded, setExamEnded] = useState(false);

  const [quizQuestions] = useState(() =>
    mode === "exam"
      ? [...questionSet].sort(() => Math.random() - 0.5)
      : questionSet
  );

  // timer for exam
  useEffect(() => {
    if (mode !== "exam" || examEnded) return;

    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setExamEnded(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, examEnded]);

  const q = quizQuestions[current];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.answer) setScore((s) => s + 1);
    setShowNext(true);
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowNext(false);

    if (current < quizQuestions.length - 1) {
      setCurrent((c) => c + 1);
      return;
    }

    // PRACTICE COMPLETE
    if (mode === "practice") {
      updateProgress(category, topic, "practice");
      onBack();
      return;
    }

    // EXAM COMPLETE
    if (mode === "exam") {
      const passed = score >= Math.ceil(quizQuestions.length * 0.6);
      updateProgress(category, topic, "exam", passed);
      setExamEnded(true);
    }
  };

  if (mode === "exam" && examEnded) {
    return (
      <div className="quiz-card">
        <h2>Exam Completed</h2>
        <p>
          Score: {score} / {quizQuestions.length}
        </p>
        <button className="next-btn" onClick={onBack}>
          Back to Modules
        </button>
      </div>
    );
  }

  return (
    <>
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      {mode === "exam" && <div className="timer">⏳ {time}s</div>}

      <div className="quiz-card">
        <h2>{q.question}</h2>

        <div className="options-grid">
          {q.options.map((opt, idx) => {
            let cls = "option-btn";

            if (mode === "practice" && selected !== null) {
              if (idx === q.answer) cls += " correct";
              else if (idx === selected) cls += " wrong";
            }

            if (mode === "exam" && selected === idx) {
              cls += " selected";
            }

            return (
              <button
                key={idx}
                className={cls}
                onClick={() => handleSelect(idx)}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {showNext && (
          <button className="next-btn" onClick={nextQuestion}>
            Next
          </button>
        )}
      </div>
    </>
  );
}

export default Quiz;
