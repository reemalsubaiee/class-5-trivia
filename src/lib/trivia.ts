import { FILM_QUESTIONS } from "@/data/questions";

export const QUESTION_COUNT = 5;

export type Question = {
  id: string;
  question: string;
  answers: string[];
  correctAnswer: string;
  difficulty: string;
};

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Picks 5 random film questions from the local bank, with answers in random order. */
export function pickFilmQuestions(): Question[] {
  return shuffle(FILM_QUESTIONS)
    .slice(0, QUESTION_COUNT)
    .map((q) => ({
      id: q.question,
      question: q.question,
      correctAnswer: q.correctAnswer,
      answers: shuffle([q.correctAnswer, ...q.incorrectAnswers]),
      difficulty: q.difficulty,
    }));
}
