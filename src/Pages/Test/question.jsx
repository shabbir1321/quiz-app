const questions = {
  coreProgramming: {
    programmingLogic: [
      {
        question: "Which loop is best when the number of iterations is unknown?",
        options: ["for", "while", "foreach", "do-while"],
        answer: 1,
        difficulty: "easy",
      },
      {
        question: "Which condition will always execute at least once?",
        options: ["for", "while", "do-while", "if"],
        answer: 2,
        difficulty: "easy",
      },
      {
        question: "What is the purpose of a break statement?",
        options: [
          "Exit the program",
          "Skip one iteration",
          "Terminate the loop",
          "Restart the loop",
        ],
        answer: 2,
        difficulty: "easy",
      },
    ],

    oops: [
      {
        question: "Which OOP concept hides internal implementation details?",
        options: ["Inheritance", "Encapsulation", "Polymorphism", "Overloading"],
        answer: 1,
        difficulty: "easy",
      },
      {
        question: "Which concept allows the same method name with different behavior?",
        options: ["Encapsulation", "Abstraction", "Polymorphism", "Inheritance"],
        answer: 2,
        difficulty: "easy",
      },
      {
        question: "Which keyword is used to inherit a class in most OOP languages?",
        options: ["extends", "inherits", "implements", "super"],
        answer: 0,
        difficulty: "easy",
      },
    ],
  },

  webDevelopment: {
    htmlCss: [
      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: 0,
        difficulty: "easy",
      },
      {
        question: "Which CSS property is used to change text color?",
        options: ["text-color", "font-color", "color", "foreground"],
        answer: 2,
        difficulty: "easy",
      },
      {
        question: "Which CSS unit is relative to the viewport width?",
        options: ["em", "rem", "vh", "vw"],
        answer: 3,
        difficulty: "medium",
      },
    ],

    javascriptDom: [
      {
        question: "Which method selects an element by ID?",
        options: [
          "getElementById",
          "querySelectorAll",
          "getElementsByClassName",
          "selectById",
        ],
        answer: 0,
        difficulty: "easy",
      },
      {
        question: "What does event.preventDefault() do?",
        options: [
          "Stops event bubbling",
          "Prevents default browser behavior",
          "Removes event listener",
          "Reloads page",
        ],
        answer: 1,
        difficulty: "easy",
      },
      {
        question: "Which event fires when a button is clicked?",
        options: ["onhover", "onpress", "onclick", "onsubmit"],
        answer: 2,
        difficulty: "easy",
      },
    ],

    react: [
      {
        question: "Which hook is used to manage state in React?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        answer: 1,
        difficulty: "easy",
      },
      {
        question: "What is JSX?",
        options: [
          "JavaScript XML",
          "JSON extension",
          "Java syntax",
          "React template engine",
        ],
        answer: 0,
        difficulty: "easy",
      },
      {
        question: "Which hook runs after render?",
        options: ["useState", "useRef", "useEffect", "useContext"],
        answer: 2,
        difficulty: "easy",
      },
    ],
  },
};

export default questions;
