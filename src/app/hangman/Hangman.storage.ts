
import type { HangmanState } from "./Hangman.types";

interface SavedGame {
  version: 1;
  game: HangmanState;
}

const STORAGE_KEY = "offline-games-hangman";

export function loadGame(): HangmanState | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return null;

    const parsed: unknown = JSON.parse(saved);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("version" in parsed) ||
      !("game" in parsed) ||
      parsed.version !== 1
    ) {
      return null;
    }

    const game = parsed.game as HangmanState;

    if (
      typeof game.word !== "string" ||
      !/^[A-Z]+$/.test(game.word) ||
      !Array.isArray(game.guessedLetters) ||
      !Array.isArray(game.usedWords) ||
      typeof game.score !== "number" ||
      typeof game.bestScore !== "number" ||
      typeof game.wrongGuesses !== "number" ||
      typeof game.maxWrongGuesses !== "number" ||
      !["playing", "won", "lost"].includes(game.status)
    ) {
      return null;
    }

    return game;
  } catch {
    return null;
  }
}

export function saveGame(game: HangmanState): void {
  try {
    const saved: SavedGame = {
      version: 1,
      game,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(saved)
    );
  } catch {
    // Storage may be unavailable or full.
    // The game should remain playable regardless.
  }
}

export function clearSavedGame(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}
