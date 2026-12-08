type ScoreBoardProps = {
  score: number;
  answered: number;
  total: number;
};

export function ScoreBoard({ score, answered, total }: ScoreBoardProps) {
  return (
    <div className="sticky top-4 z-10 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/90 px-5 py-3 backdrop-blur">
      <div aria-live="polite">
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">Score</span>
        <p className="text-2xl font-bold text-amber-400">
          {score} <span className="text-base font-medium text-zinc-400">/ {total}</span>
        </p>
      </div>

      <ol className="flex gap-1.5" aria-label={`${answered} of ${total} questions answered`}>
        {Array.from({ length: total }, (_, i) => (
          <li
            key={i}
            className={`h-2 w-6 rounded-full sm:w-8 ${i < answered ? "bg-amber-400" : "bg-zinc-700"}`}
          />
        ))}
      </ol>
    </div>
  );
}
