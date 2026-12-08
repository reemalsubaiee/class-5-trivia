import { TriviaGame } from "@/components/TriviaGame";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10 sm:py-16">
      <header className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
          Entertainment: Film
        </p>
        <h1 className="mt-2 text-4xl font-bold text-zinc-50 sm:text-5xl">Film Trivia</h1>
        <p className="mt-3 text-zinc-400">5 questions. 4 choices each. How well do you know the movies?</p>
      </header>

      <TriviaGame />
    </main>
  );
}
