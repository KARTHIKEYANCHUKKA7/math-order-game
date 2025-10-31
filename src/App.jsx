import React, { useState, useEffect } from "react";

const operators = ["+", "-", "*", "/"];

// ✅ Generate random math problems (decimals 0–10)
const generateQuestionSet = () => {
  const questions = Array.from({ length: 3 }, () => {
    let num1 = +(Math.random() * 10).toFixed(1);
    let num2 = +(Math.random() * 10).toFixed(1);
    const op = operators[Math.floor(Math.random() * operators.length)];

    if (op === "/" && num2 === 0) num2 = +(Math.random() * 9 + 1).toFixed(1);

    let result;
    switch (op) {
      case "+": result = +(num1 + num2).toFixed(1); break;
      case "-": result = +(num1 - num2).toFixed(1); break;
      case "*": result = +(num1 * num2).toFixed(1); break;
      case "/": result = +(num1 / num2).toFixed(1); break;
      default: result = 0;
    }

    return { expression: `${num1} ${op} ${num2}`, result };
  });
  return questions;
};

export default function MathOrderGame() {
  const [questions, setQuestions] = useState(generateQuestionSet());
  const [selected, setSelected] = useState([]);
  const [timer, setTimer] = useState(15);
  const [score, setScore] = useState(0);

  // Timer
  useEffect(() => {
    if (timer === 0) {
      handleNextRound();
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Select or Undo
  const handleSelect = (expr) => {
    if (selected.includes(expr)) {
      setSelected(selected.filter((e) => e !== expr)); // undo
    } else {
      setSelected([...selected, expr]);
    }
  };

  // Auto check when 3 selected
  useEffect(() => {
    if (selected.length === 3) {
      const correctOrder = [...questions].sort((a, b) => a.result - b.result);
      const userOrder = selected.map((expr) =>
        questions.find((q) => q.expression === expr)
      );
      const correct = correctOrder.every(
        (q, i) => q.expression === userOrder[i].expression
      );

      if (correct) {
        setScore(score + 1);
        setTimeout(handleNextRound, 700);
      } else {
        setTimeout(handleNextRound, 1000);
      }
    }
  }, [selected]);

  const handleNextRound = () => {
    setQuestions(generateQuestionSet());
    setSelected([]);
    setTimer(15);
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: 20,
        fontFamily: "Poppins, Arial, sans-serif",
        backgroundColor: "#fefefe",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ color: "#333", fontSize: "28px", marginBottom: 10 }}>
        🧮 Math Order Game
      </h2>
      <h3 style={{ color: "#555", margin: 5 }}>⏱️ Time Left: {timer}s</h3>
      <h3 style={{ color: "#0077b6", margin: 5 }}>⭐ Score: {score}</h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
          marginTop: 20,
        }}
      >
        {questions.map((q) => (
          <button
            key={q.expression}
            onClick={() => handleSelect(q.expression)}
            style={{
              width: "80%",
              maxWidth: "300px",
              padding: "15px",
              fontSize: "22px",
              fontWeight: "600",
              borderRadius: "12px",
              border: "2px solid #0077b6",
              color: selected.includes(q.expression) ? "#fff" : "#0077b6",
              backgroundColor: selected.includes(q.expression)
                ? "#0077b6"
                : "#ffffff",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              transition: "0.2s ease",
            }}
          >
            {q.expression}
          </button>
        ))}
      </div>
    </div>
  );
}
