import type { Question } from "@/lib/trivia";
import { AnswerButton, type AnswerStatus } from "./AnswerButton";

type QuestionCardProps = {
  question: Question;
  number: number;
  total: number;
  selectedAnswer: string | null;
  onAnswer: (answer: string) => void;
  onNext: () => void;
};

const LETTERS = ["A", "B", "C", "D"];

function statusFor(answer: string, question: Question, selected: string | null): AnswerStatus {
  if (selected === null) return "idle";
  if (answer === question.correctAnswer) return "correct";
  if (answer === selected) return "wrong";
  return "dimmed";
}

export function QuestionCard({
  question,
  number,
  total,
  selectedAnswer,
  onAnswer,
  onNext,
}: QuestionCardProps) {
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const isLast = number === total;

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl shadow-black/40 sm:p-8">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-amber-400">
          Question {number} of {total}
        </span>
        <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium capitalize text-zinc-300">
          {question.difficulty}
        </span>
      </div>

      <h2 className="mb-6 text-xl font-semibold leading-snug text-zinc-50 sm:text-2xl">
        {question.question}
      </h2>

      <div className="grid gap-3">
        {question.answers.map((answer, i) => (
          <AnswerButton
            key={answer}
            letter={LETTERS[i]}
            label={answer}
            status={statusFor(answer, question, selectedAnswer)}
            disabled={answered}
            onClick={() => onAnswer(answer)}
          />
        ))}
      </div>

      <div aria-live="polite" className="mt-6 min-h-[3.5rem]">
        {answered && (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p
              className={`text-lg font-semibold ${isCorrect ? "text-emerald-400" : "text-rose-400"}`}
            >
              {isCorrect ? (
                "✓ Correct!"
              ) : (
                <>
                  ✗ Wrong. The answer was{" "}
                  <span className="text-zinc-50">{question.correctAnswer}</span>.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onNext}
              autoFocus
              className="shrink-0 cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 font-semibold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              {isLast ? "See results" : "Next question →"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
