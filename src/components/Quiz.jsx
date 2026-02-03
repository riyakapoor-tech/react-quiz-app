import React from "react";
import { Questions } from "./Questions";
import { useState } from "react";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lock, setLock] = useState(false);
  const [showResult, setShowResult] = useState(0);
  const question = Questions[index];

  const restartQuiz = () => {
    setIndex(0);
    setLock(false);
    setScore(0);
    setShowResult(false);
  };

  const chnageQuestion = () => {
    if (index < Questions.length - 1) {
      setIndex((prev) => prev + 1);
      setLock(false);

      const options = document.querySelectorAll("li");
      options.forEach((li) => li.classList.remove("correct", "wrong"));
    } else {
      setShowResult(true);
    }
  };
  const checkAnswer = (e, ans) => {
    if (lock === false) {
      if (question.answer === ans) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
        setLock(true);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
      }
    }
  };
  if (showResult) {
    return (
      <div className="conatiner">
        <h2>
          your score is {score} out of {Questions.length}
          <button onClick={restartQuiz}>Retake quiz</button>
        </h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1> CAPITAL QUIZ</h1>
      <hr />
      <h2>
        {index + 1}. {question.question}
      </h2>
      <ul>
        <li
          onClick={(e) => {
            checkAnswer(e, 1);
          }}
        >
          {question.options[0]}
        </li>
        <li
          onClick={(e) => {
            checkAnswer(e, 2);
          }}
        >
          {question.options[1]}
        </li>
        <li
          onClick={(e) => {
            checkAnswer(e, 3);
          }}
        >
          {question.options[2]}
        </li>
        <li
          onClick={(e) => {
            checkAnswer(e, 4);
          }}
        >
          {question.options[3]}
        </li>
      </ul>
      <button className="index" onClick={chnageQuestion}>
        next
      </button>
      <div>
        {index + 1} out of {Questions.length}
      </div>
    </div>
  );
};

export default Quiz;
