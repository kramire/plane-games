
export type Difficulty = "easy" | "medium" | "hard";

export type WordCategory =
  | "Animals"
  | "Food"
  | "Geography"
  | "Nature"
  | "Science"
  | "Sports"
  | "Technology"
  | "Entertainment"
  | "Everyday Life"
  | "General Knowledge";

export type HangmanWord = {
  word: string;
  category: WordCategory;
  difficulty: Difficulty;
  hint: string;
};

export type GameStatus =
  | "playing"
  | "won"
  | "lost";

export type HangmanState = {
  word: string;
  category: WordCategory;
  difficulty: Difficulty;
  hint: string;
  guessedLetters: Array<string>;
  wrongGuesses: number;
  maxWrongGuesses: number;
  status: GameStatus;
  score: number;
  bestScore: number;
  usedWords: Array<string>;
};
