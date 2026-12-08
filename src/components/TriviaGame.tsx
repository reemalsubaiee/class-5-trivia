"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import {
  fetchFilmQuestions,
  QUESTION_COUNT,
  type Question,
  type QuestionSource,
} from "@/lib/trivia";
import { QuestionCard } from "./QuestionCard";
import { ResultScreen } from "./ResultScreen";
import { ScoreBoard } from "./ScoreBoard";

type Status = "loading" | "playing" | "finished";
type LoadResult = Awaited<ReturnType<typeof fetchFilmQuestions>>;

export function TriviaGame() {
  const [round, setRound] = useState(0);
  const [status, setStatus] = useState<Status>("loading");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [source, setSource] = useState<QuestionSource>("api");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  // One request per round, even when React runs this effect twice in development.
  const requestRef = useRef<{ round: number; promise: Promise<LoadResult> } | null>(null);

  useEffect(() => {
    let active = true;
    if (requestRef.current?.round !== round) {
      requestRef.current = { round, promise: fetchFilmQuestions() };
    }
    requestRef.current.promise.then((result) => {
      if (!active) return;
      startTransition(() => {
        setQuestions(result.questions);
        setSource(result.source);
        setStatus("playing");
      });
    });
    return () => {
      active = false;
    };
  }, [round]);

  const answeredCount = index + (selected !== null ? 1 : 0);

  function handleAnswer(answer: string) {
    if (selected !== null) return;
    setSelected(answer);
    if (answer === questions[index].correctAnswer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (index + 1 >= questions.length) {
      setStatus("finished");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function handlePlayAgain() {
    setStatus("loading");
    setIndex(0);
    setSelected(null);
    setScore(0);
    setRound((r) => r + 1);
  }

  return (
    <div className="flex flex-col gap-6">
      <ScoreBoard
        score={score}
        answered={status === "finished" ? QUESTION_COUNT : answeredCount}
        total={QUESTION_COUNT}
      />

      {status === "loading" && <LoadingCard />}

      {status === "playing" && questions[index] && (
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

      {status === "finished" && (
        <ResultScreen score={score} total={questions.length} onPlayAgain={handlePlayAgain} />
      )}

      {source === "offline" && status !== "loading" && (
        <p className="text-center text-sm text-zinc-500">
          Couldn&apos;t reach Open Trivia DB, so these are built-in film questions.
        </p>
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
      <p className="mt-6 text-sm text-zinc-500">Rolling the film…</p>
    </section>
  );
}
