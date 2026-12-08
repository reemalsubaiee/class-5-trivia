// Local dummy questions for the "Entertainment: Film" category.
// Add more entries here; each game picks 5 at random.

export type QuestionData = {
  question: string;
  correctAnswer: string;
  incorrectAnswers: [string, string, string];
  difficulty: "easy" | "medium" | "hard";
};

export const FILM_QUESTIONS: QuestionData[] = [
  {
    question: "Which film won the Academy Award for Best Picture at the 1998 Oscars?",
    correctAnswer: "Titanic",
    incorrectAnswers: ["Good Will Hunting", "L.A. Confidential", "As Good as It Gets"],
    difficulty: "medium",
  },
  {
    question: "Who directed the 1993 film \"Jurassic Park\"?",
    correctAnswer: "Steven Spielberg",
    incorrectAnswers: ["James Cameron", "George Lucas", "Robert Zemeckis"],
    difficulty: "easy",
  },
  {
    question: "In \"The Wizard of Oz\" (1939), what color are Dorothy's slippers?",
    correctAnswer: "Red",
    incorrectAnswers: ["Silver", "Gold", "Green"],
    difficulty: "easy",
  },
  {
    question: "Which character does Elijah Wood play in \"The Lord of the Rings\" films?",
    correctAnswer: "Frodo Baggins",
    incorrectAnswers: ["Samwise Gamgee", "Bilbo Baggins", "Peregrin Took"],
    difficulty: "easy",
  },
  {
    question: "Which actor played the Joker in \"The Dark Knight\" (2008)?",
    correctAnswer: "Heath Ledger",
    incorrectAnswers: ["Jack Nicholson", "Joaquin Phoenix", "Jared Leto"],
    difficulty: "easy",
  },
  {
    question: "Which 1994 Disney animated film features the song \"Hakuna Matata\"?",
    correctAnswer: "The Lion King",
    incorrectAnswers: ["Aladdin", "Pocahontas", "Mulan"],
    difficulty: "easy",
  },
  {
    question: "In \"Back to the Future\", how fast must the DeLorean go to travel through time?",
    correctAnswer: "88 mph",
    incorrectAnswers: ["75 mph", "99 mph", "121 mph"],
    difficulty: "easy",
  },
  {
    question: "Who composed the score for \"Star Wars\" (1977)?",
    correctAnswer: "John Williams",
    incorrectAnswers: ["Hans Zimmer", "Ennio Morricone", "Howard Shore"],
    difficulty: "medium",
  },
  {
    question: "Which film features the line \"Here's looking at you, kid\"?",
    correctAnswer: "Casablanca",
    incorrectAnswers: ["Gone with the Wind", "Citizen Kane", "The Maltese Falcon"],
    difficulty: "medium",
  },
  {
    question: "In \"The Matrix\" (1999), which color pill does Neo take?",
    correctAnswer: "Red",
    incorrectAnswers: ["Blue", "Green", "Yellow"],
    difficulty: "easy",
  },
  {
    question: "Which Stanley Kubrick film is based on a Stephen King novel?",
    correctAnswer: "The Shining",
    incorrectAnswers: ["Eyes Wide Shut", "2001: A Space Odyssey", "Dr. Strangelove"],
    difficulty: "medium",
  },
  {
    question: "In \"Finding Nemo\" (2003), what kind of fish is Nemo?",
    correctAnswer: "Clownfish",
    incorrectAnswers: ["Blue tang", "Goldfish", "Angelfish"],
    difficulty: "easy",
  },
];
