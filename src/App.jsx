import React, { useState, useEffect } from "react";

const operators = ["+", "-", "*", "/"];

// ✅ Generate random math problems (with decimals, safe division)
const generateQuestionSet = () => {
  const questions = Array.from({ length: 3 }, () => {
    let num1 = +(Math.random() * 10).toFixed(1); // decimals 0–10
    let num2 = +(Math.random() * 10).toFixed(1);
    const op = operators[Math.floor(Math.random() * operators.length)];

    // avoid division by 0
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

  // ⏱ Timer
  useEffect(() => {
    if (timer === 0) {
      handleNextRound();
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // 🧠 Select or Undo
  const handleSelect = (expr) => {
    if (selected.includes(expr)) {
      // undo
      setSelected(selected.filter((e) => e !== expr));
    } else {
      setSelected([...selected, expr]);
    }
  };

  // 🎯 Check correctness automatically when 3 are selected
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
        setTimeout(handleNextRound, 700); // small delay before next question
      } else {
        // briefly show incorrect before resetting
        setTimeout(handleNextRound, 1000);
      }
    }
  }, [selected]);

  // 🚀 Next question
  const handleNextRound = () => {
    setQuestions(generateQuestionSet());
    setSelected([]);
    setTimer(15);
  };

  return (
    <div style={{ textAlign: "center", padding: 30, fontFamily: "Arial" }}>
      <h2>🧮 Math Order Game</h2>
      <h3>Time Left: {timer}s</h3>
      <h3>Score: {score}</h3>

      {questions.map((q) => (
        <button
          key={q.expression}
          onClick={() => handleSelect(q.expression)}
          style={{
            margin: 10,
            padding: "15px 25px",
            fontSize: "18px",
            borderRadius: "10px",
            cursor: "pointer",
            background: selected.includes(q.expression)
              ? "#a8e6cf"
              : "#f0f0f0",
          }}
        >
          {q.expression}
        </button>
      ))}
    </div>
  );
}
