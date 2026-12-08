"use client";

import { startTransition, useEffect, useState } from "react";
import { pickFilmQuestions, QUESTION_COUNT, type Question } from "@/lib/trivia";
import { QuestionCard } from "./QuestionCard";
import { ResultScreen } from "./ResultScreen";
import { ScoreBoard } from "./ScoreBoard";

export function TriviaGame() {
  // Questions are picked at random, so it happens after mount (not during
  // server rendering) to keep the server HTML and the browser in sync.
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    startTransition(() => setQuestions(pickFilmQuestions()));
  }, []);

  const answeredCount = finished ? QUESTION_COUNT : index + (selected !== null ? 1 : 0);

  function handleAnswer(answer: string) {
    if (!questions || selected !== null) return;
    setSelected(answer);
    if (answer === questions[index].correctAnswer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (!questions) return;
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function handlePlayAgain() {
    setQuestions(pickFilmQuestions());
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <ScoreBoard score={score} answered={answeredCount} total={QUESTION_COUNT} />

      {questions === null && <LoadingCard />}

      {questions !== null && !finished && (
        <QuestionCard
          key={questions[index].id}
          question={questions[index]}
          number={index + 1}
          total={questions.length}
          selectedAnswer={selected}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      )}

      {questions !== null && finished && (
        <ResultScreen score={score} total={questions.length} onPlayAgain={handlePlayAgain} />
      )}
    </div>
  );
}

function LoadingCard() {
  return (
    <section
      aria-busy
      aria-label="Loading questions"
      className="animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8"
    >
      <div className="mb-4 h-4 w-32 rounded bg-zinc-800" />
      <div className="mb-2 h-7 w-full rounded bg-zinc-800" />
      <div className="mb-6 h-7 w-2/3 rounded bg-zinc-800" />
      <div className="grid gap-3">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-14 rounded-xl bg-zinc-800" />
        ))}
      </div>
    </section>
  );
}
