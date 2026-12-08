export const QUESTION_COUNT = 5;

// Open Trivia DB category 11 = "Entertainment: Film". url3986 encoding avoids HTML entities.
const API_URL = `https://opentdb.com/api.php?amount=${QUESTION_COUNT}&category=11&type=multiple&encode=url3986`;
const RATE_LIMIT_WAIT_MS = 5500;

export type Question = {
  id: string;
  question: string;
  answers: string[];
  correctAnswer: string;
  difficulty: string;
};

export type QuestionSource = "api" | "offline";

type RawQuestion = {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  difficulty: string;
};

type ApiResponse = {
  response_code: number;
  results: RawQuestion[];
};

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toQuestion(raw: RawQuestion, index: number): Question {
  return {
    id: `${index}-${raw.question}`,
    question: raw.question,
    correctAnswer: raw.correct_answer,
    answers: shuffle([raw.correct_answer, ...raw.incorrect_answers]),
    difficulty: raw.difficulty,
  };
}

function decode(raw: RawQuestion): RawQuestion {
  return {
    question: decodeURIComponent(raw.question),
    correct_answer: decodeURIComponent(raw.correct_answer),
    incorrect_answers: raw.incorrect_answers.map((a) => decodeURIComponent(a)),
    difficulty: decodeURIComponent(raw.difficulty),
  };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Loads 5 film questions from Open Trivia DB. The API allows one request every
 * 5 seconds, so a rate-limited request is retried once. If the API still can't
 * be reached, a built-in set of film questions is used instead.
 */
export async function fetchFilmQuestions(): Promise<{
  questions: Question[];
  source: QuestionSource;
}> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(API_URL, { cache: "no-store" });
      const data = (await res.json()) as ApiResponse;

      if (data.response_code === 0 && data.results.length === QUESTION_COUNT) {
        return {
          questions: data.results.map((raw, i) => toQuestion(decode(raw), i)),
          source: "api",
        };
      }
      // response_code 5 = rate limited: wait and try once more.
      if (data.response_code === 5 && attempt === 0) {
        await wait(RATE_LIMIT_WAIT_MS);
        continue;
      }
      break;
    } catch {
      break;
    }
  }

  return {
    questions: shuffle(FALLBACK_QUESTIONS)
      .slice(0, QUESTION_COUNT)
      .map((raw, i) => toQuestion(raw, i)),
    source: "offline",
  };
}

const FALLBACK_QUESTIONS: RawQuestion[] = [
  {
    question: "Which film won the Academy Award for Best Picture at the 1998 Oscars?",
    correct_answer: "Titanic",
    incorrect_answers: ["Good Will Hunting", "L.A. Confidential", "As Good as It Gets"],
    difficulty: "medium",
  },
  {
    question: "Who directed the 1993 film \"Jurassic Park\"?",
    correct_answer: "Steven Spielberg",
    incorrect_answers: ["James Cameron", "George Lucas", "Robert Zemeckis"],
    difficulty: "easy",
  },
  {
    question: "In \"The Wizard of Oz\" (1939), what color are Dorothy's slippers?",
    correct_answer: "Red",
    incorrect_answers: ["Silver", "Gold", "Green"],
    difficulty: "easy",
  },
  {
    question: "Which character does Elijah Wood play in \"The Lord of the Rings\" films?",
    correct_answer: "Frodo Baggins",
    incorrect_answers: ["Samwise Gamgee", "Bilbo Baggins", "Peregrin Took"],
    difficulty: "easy",
  },
  {
    question: "Which actor played the Joker in \"The Dark Knight\" (2008)?",
    correct_answer: "Heath Ledger",
    incorrect_answers: ["Jack Nicholson", "Joaquin Phoenix", "Jared Leto"],
    difficulty: "easy",
  },
  {
    question: "Which 1994 Disney animated film features the song \"Hakuna Matata\"?",
    correct_answer: "The Lion King",
    incorrect_answers: ["Aladdin", "Pocahontas", "Mulan"],
    difficulty: "easy",
  },
  {
    question: "In \"Back to the Future\", how fast must the DeLorean go to travel through time?",
    correct_answer: "88 mph",
    incorrect_answers: ["75 mph", "99 mph", "121 mph"],
    difficulty: "easy",
  },
  {
    question: "Who composed the score for \"Star Wars\" (1977)?",
    correct_answer: "John Williams",
    incorrect_answers: ["Hans Zimmer", "Ennio Morricone", "Howard Shore"],
    difficulty: "medium",
  },
  {
    question: "Which film features the line \"Here's looking at you, kid\"?",
    correct_answer: "Casablanca",
    incorrect_answers: ["Gone with the Wind", "Citizen Kane", "The Maltese Falcon"],
    difficulty: "medium",
  },
  {
    question: "In \"The Matrix\" (1999), which color pill does Neo take?",
    correct_answer: "Red",
    incorrect_answers: ["Blue", "Green", "Yellow"],
    difficulty: "easy",
  },
];
