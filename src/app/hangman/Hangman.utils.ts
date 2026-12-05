
import type {
  Difficulty,
  HangmanWord,
  WordCategory,
} from "./Hangman.types";

import { words } from "./Hangman.data";

type WordSelectionOptions = {
  difficulty?: Difficulty;
  category?: WordCategory;
  usedWords?: Array<string>;
};

export function getRandomWord({
  difficulty,
  category,
  usedWords = [],
}: WordSelectionOptions = {}): HangmanWord {
  const availableWords = words.filter((entry) => {
    const matchesDifficulty =
      !difficulty || entry.difficulty === difficulty;

    const matchesCategory =
      !category || entry.category === category;

    return matchesDifficulty && matchesCategory;
  });

  if (availableWords.length === 0) {
    throw new Error(
      "No words available for the selected filters."
    );
  }

const unusedWords = availableWords.filter(
  (entry) => !usedWords.includes(entry.word)
);

const wordPool =
  unusedWords.length > 0
    ? unusedWords
    : availableWords;

const randomIndex = Math.floor(
  Math.random() * wordPool.length
);

  return wordPool[randomIndex];
}

export function normalizeLetter(letter: string): string {
  return letter.trim().toUpperCase();
}

export function isValidLetter(letter: string): boolean {
  return /^[A-Z]$/.test(normalizeLetter(letter));
}

export function getUniqueLetters(word: string): string[] {
  return [...new Set(word.split(""))];
}