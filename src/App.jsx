import { useState } from "react";
import { QUESTIONS } from "./questions.js";

function getInitialState() {
  return {
    currentIndex: 0,
    answers: [],
    finished: false,
  };
}

export function App() {
  const [state, setState] = useState(getInitialState);

  const currentQuestion = QUESTIONS[state.currentIndex];
  const totalQuestions = QUESTIONS.length;

  function handleAnswer(choiceIndex) {
    if (state.finished) return;

    const isCorrect = choiceIndex === currentQuestion.answerIndex;

    const newAnswers = [
      ...state.answers,
      {
        questionId: currentQuestion.id,
        choiceIndex,
        isCorrect,
      },
    ];

    const nextIndex = state.currentIndex + 1;
    const finished = nextIndex >= totalQuestions;

    setState({
      currentIndex: finished ? state.currentIndex : nextIndex,
      answers: newAnswers,
      finished,
    });
  }

  function handleRestart() {
    setState(getInitialState());
  }

  const correctCount = state.answers.filter((a) => a.isCorrect).length;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="app">
      <header className="header">
        <h1>Quiz Docker pour développeurs</h1>
        <p>
          Répondez aux questions pour tester vos connaissances sur Docker. Cet
          exercice est une application <strong>React</strong> qui sera ensuite
          exécutée dans un <strong>conteneur Docker</strong>.
        </p>
      </header>

      <main className="main">
        {!state.finished ? (
          <QuestionCard
            question={currentQuestion}
            questionNumber={state.currentIndex + 1}
            totalQuestions={totalQuestions}
            onAnswer={handleAnswer}
          />
        ) : (
          <Results
            answers={state.answers}
            onRestart={handleRestart}
            scorePercent={scorePercent}
          />
        )}
      </main>

      <footer className="footer">
        <p>
          Exemple pédagogique : React + Vite, packagé et servi par Docker via
          nginx.
        </p>
      </footer>
    </div>
  );
}

function QuestionCard({ question, questionNumber, totalQuestions, onAnswer }) {
  return (
    <section className="card">
      <div className="card-header">
        <span className="badge">
          Question {questionNumber} / {totalQuestions}
        </span>
        <h2>{question.question}</h2>
      </div>

      <ul className="choices">
        {question.choices.map((choice, index) => (
          <li key={index}>
            <button
              type="button"
              className="choice-btn"
              onClick={() => onAnswer(index)}
            >
              <span className="choice-index">{index + 1}</span>
              <span>{choice}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="hint">
        Cliquez sur une réponse pour passer à la question suivante.
      </p>
    </section>
  );
}

function Results({ answers, onRestart, scorePercent }) {
  const totalQuestions = QUESTIONS.length;

  let message = "Pas mal, continue à pratiquer Docker !";
  if (scorePercent === 100) {
    message = "Parfait ! Tu es prêt pour le Docker en production.";
  } else if (scorePercent <= 50) {
    message =
      "C'est un bon début. Revois les notions de base puis refais le quiz.";
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Résultats du quiz</h2>
      </div>

      <div className="score">
        <p className="score-main">
          Score : <strong>{scorePercent}%</strong> (
          {answers.filter((a) => a.isCorrect).length} / {totalQuestions} bonnes
          réponses)
        </p>
        <p className="score-message">{message}</p>
      </div>

      <details className="details">
        <summary>Voir les explications question par question</summary>
        <ul className="review-list">
          {QUESTIONS.map((q) => {
            const userAnswer = answers.find((a) => a.questionId === q.id);
            const userChoice =
              userAnswer != null ? q.choices[userAnswer.choiceIndex] : null;
            const correctChoice = q.choices[q.answerIndex];
            const isCorrect = userAnswer?.isCorrect;

            return (
              <li
                key={q.id}
                className={`review-item ${isCorrect ? "correct" : "wrong"}`}
              >
                <p className="review-question">{q.question}</p>
                <p>
                  Votre réponse :{" "}
                  <strong>
                    {userChoice ?? "Aucune réponse (question non atteinte)"}
                  </strong>
                </p>
                <p>
                  Bonne réponse : <strong>{correctChoice}</strong>
                </p>
                <p className="review-explanation">{q.explanation}</p>
              </li>
            );
          })}
        </ul>
      </details>

      <button type="button" className="restart-btn" onClick={onRestart}>
        Refaire le quiz
      </button>
    </section>
  );
}

