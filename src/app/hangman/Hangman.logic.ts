
import type {
  Difficulty,
  GameStatus,
  HangmanState,
  WordCategory,
} from "./Hangman.types";

import {
  getRandomWord,
  normalizeLetter,
  isValidLetter,
} from "./Hangman.utils";

export const MAX_WRONG_GUESSES = 10;
export const HINT_UNLOCK_GUESSES = 4;

const DIFFICULTY_POINTS: Record<Difficulty, number> = {
  easy: 10,
  medium: 20,
  hard: 30,
};

type CreateGameOptions = {
  difficulty?: Difficulty;
  category?: WordCategory;
  bestScore?: number;
  usedWords?: string[];
};

export function createGame(
  options: CreateGameOptions = {}
): HangmanState {
  const {
    difficulty,
    category,
    bestScore = 0,
    usedWords = [],
  } = options;

  const selectedWord = getRandomWord({
    difficulty,
    category,
    usedWords,
  });

  return {
    word: selectedWord.word,
    category: selectedWord.category,
    difficulty: selectedWord.difficulty,
    hint: selectedWord.hint,
    guessedLetters: [],
    wrongGuesses: 0,
    maxWrongGuesses: MAX_WRONG_GUESSES,
    status: "playing",
    score: 0,
    bestScore,
    usedWords: [...usedWords, selectedWord.word],
  };
}

export function guessLetter(
  state: HangmanState,
  letter: string
): HangmanState {
  const normalized = normalizeLetter(letter);

  if (state.status !== "playing") {
    return state;
  }

  if (!isValidLetter(normalized)) {
    return state;
  }

  if (state.guessedLetters.includes(normalized)) {
    return state;
  }

  const guessedLetters = [
    ...state.guessedLetters,
    normalized,
  ];

  const isCorrect = state.word.includes(normalized);

  const wrongGuesses = isCorrect
    ? state.wrongGuesses
    : state.wrongGuesses + 1;

  const hasWon = [...new Set(state.word)].every(
    (character) => guessedLetters.includes(character)
  );

  let status: GameStatus = "playing";

  if (hasWon) {
    status = "won";
  } else if (wrongGuesses >= state.maxWrongGuesses) {
    status = "lost";
  }

  const score =
    status === "won"
      ? state.score + DIFFICULTY_POINTS[state.difficulty]
      : state.score;

  return {
    ...state,
    guessedLetters,
    wrongGuesses,
    status,
    score,
    bestScore: Math.max(state.bestScore, score),
  };
}

export function startNewGame(
  state: HangmanState
): HangmanState {
  return createGame({
    difficulty: state.difficulty,
    bestScore: state.bestScore,
    usedWords: state.usedWords,
  });
}

export function getRemainingGuesses(
  state: HangmanState
): number {
  return state.maxWrongGuesses - state.wrongGuesses;
}

export function isLetterGuessed(
  state: HangmanState,
  letter: string
): boolean {
  return state.guessedLetters.includes(
    normalizeLetter(letter)
  );
}

export function isLetterCorrect(
  state: HangmanState,
  letter: string
): boolean {
  const normalized = normalizeLetter(letter);

  return (
    state.guessedLetters.includes(normalized) &&
    state.word.includes(normalized)
  );
}

export function getRevealedWord(
  state: HangmanState
): string[] {
  return state.word.split("").map((letter) => {
    if (
      state.guessedLetters.includes(letter) ||
      state.status === "lost"
    ) {
      return letter;
    }

    return "";
  });
}
