type ResultScreenProps = {
  score: number;
  total: number;
  onPlayAgain: () => void;
};

function messageFor(score: number, total: number): string {
  if (score === total) return "Perfect score! You're a true cinephile.";
  if (score >= total * 0.6) return "Great job! You know your movies.";
  if (score > 0) return "Not bad. Time for a movie marathon?";
  return "Tough round. Grab some popcorn and try again!";
}

export function ResultScreen({ score, total, onPlayAgain }: ResultScreenProps) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center shadow-xl shadow-black/40">
      <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">That&apos;s a wrap!</p>
      <h2 className="mt-3 text-lg text-zinc-300">Your final score</h2>
      <p className="mt-1 text-6xl font-bold text-zinc-50">
        {score}
        <span className="text-3xl text-zinc-500"> / {total}</span>
      </p>
      <p className="mt-4 text-zinc-300">{messageFor(score, total)}</p>
      <button
        type="button"
        onClick={onPlayAgain}
        autoFocus
        className="mt-8 cursor-pointer rounded-xl bg-amber-400 px-8 py-3 text-lg font-semibold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        Play again
      </button>
    </section>
  );
}
