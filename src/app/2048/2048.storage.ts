
import type {
  GameState,
  SavedGame,
  Board,
} from "./2048.types";

const STORAGE_KEY = "offline-games:2048";

function isValidBoard(board: unknown): board is Board {
  if (!Array.isArray(board) || board.length !== 4) {
    return false;
  }

  return board.every(
    (row) =>
      Array.isArray(row) &&
      row.length === 4 &&
      row.every(
        (value) =>
          Number.isSafeInteger(value) &&
          value >= 0 &&
          (value === 0 || (value & (value - 1)) === 0)
      )
  );
}

function isValidSave(data: unknown): data is SavedGame {
  if (!data || typeof data !== "object") {
    return false;
  }

  const save = data as Record<string, unknown>;

  return (
    save.version === 1 &&
    isValidBoard(save.board) &&
    Number.isSafeInteger(save.score) &&
    Number.isSafeInteger(save.bestScore) &&
    (save.score as number) >= 0 &&
    (save.bestScore as number) >= (save.score as number) &&
    typeof save.hasWon === "boolean" &&
    typeof save.keepPlaying === "boolean" &&
    typeof save.isGameOver === "boolean"
  );
}

export function saveGame(state: GameState): void {
  if (typeof window === "undefined") return;

  const save: SavedGame = {
    version: 1,
    board: state.board,
    score: state.score,
    bestScore: state.bestScore,
    hasWon: state.hasWon,
    keepPlaying: state.keepPlaying,
    isGameOver: state.isGameOver,

  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(save)
    );
  } catch {
    // Storage may be unavailable or full.
    // The game remains playable in memory.
  }
}

export function loadGame(): SavedGame | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);

    if (!isValidSave(parsed)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function clearSavedGame(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}
