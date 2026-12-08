export type AnswerStatus = "idle" | "correct" | "wrong" | "dimmed";

type AnswerButtonProps = {
  letter: string;
  label: string;
  status: AnswerStatus;
  disabled: boolean;
  onClick: () => void;
};

const STATUS_STYLES: Record<AnswerStatus, string> = {
  idle: "border-zinc-700 bg-zinc-800/60 hover:border-amber-400 hover:bg-zinc-800 cursor-pointer",
  correct: "border-emerald-400 bg-emerald-500/15 text-emerald-100",
  wrong: "border-rose-400 bg-rose-500/15 text-rose-100",
  dimmed: "border-zinc-800 bg-zinc-900 text-zinc-500",
};

const BADGE_STYLES: Record<AnswerStatus, string> = {
  idle: "bg-zinc-700 text-zinc-200 group-hover:bg-amber-400 group-hover:text-zinc-950",
  correct: "bg-emerald-400 text-zinc-950",
  wrong: "bg-rose-400 text-zinc-950",
  dimmed: "bg-zinc-800 text-zinc-500",
};

const STATUS_ICON: Partial<Record<AnswerStatus, string>> = {
  correct: "✓",
  wrong: "✗",
};

export function AnswerButton({ letter, label, status, disabled, onClick }: AnswerButtonProps) {
  const icon = STATUS_ICON[status];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 disabled:cursor-default ${STATUS_STYLES[status]}`}
    >
      <span
        aria-hidden
        className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${BADGE_STYLES[status]}`}
      >
        {icon ?? letter}
      </span>
      <span className="flex-1">{label}</span>
      {status === "correct" && <span className="sr-only">(correct answer)</span>}
      {status === "wrong" && <span className="sr-only">(your answer, wrong)</span>}
    </button>
  );
}
