import "./App.css"; 
import { useState } from "react";

function App() {
  const questions = [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "Delhi", "Pune", "Chennai"],
      answer: "Delhi",
    },
    {
      question: "Which language is used in React?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript",
    },
    {
      question: "2 + 2 = ?",
      options: ["3", "4", "5", "6"],
      answer: "4",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setCurrentQuestion(currentQuestion + 1);
  };

  if (currentQuestion >= questions.length) {
  return (
    <div className="quiz-container result">
      <h1>Quiz Completed 🎉</h1>
      <h2>
        Score: {score}/{questions.length}
      </h2>
    </div>
  );
}

  return (
    <div className="quiz-container">
      <h1>React Quiz Application</h1>

      <h2>{questions[currentQuestion].question}</h2>
      <p className="score">
  Question {currentQuestion + 1} of {questions.length}
</p>

      {questions[currentQuestion].options.map((option) => (
        <div key={option}>
          <button onClick={() => handleAnswer(option)}>
            {option}
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;