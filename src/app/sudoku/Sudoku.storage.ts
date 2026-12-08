
import {
  GRID_SIZE,
  EMPTY_CELL,
  MAX_HINTS,
} from "./Sudoku.constants";

import type {
  SavedSudokuGame,
  SudokuBoard,
  SudokuGameState,
  SudokuNotes,
} from "./Sudoku.types";

import { isBoardValid, isPuzzleSolved } from "./Sudoku.logic";

const STORAGE_KEY = "offline-games:sudoku";

/**
 * Validates a Sudoku board loaded from storage.
 */
function isValidBoard(board: unknown): board is SudokuBoard {
  if (!Array.isArray(board) || board.length !== GRID_SIZE) {
    return false;
  }

  return board.every(
    (row) =>
      Array.isArray(row) &&
      row.length === GRID_SIZE &&
      row.every(
        (value) =>
          Number.isInteger(value) &&
          value >= EMPTY_CELL &&
          value <= 9
      )
  );
}

/**
 * Validates the notes grid.
 */
function isValidNotes(notes: unknown): notes is SudokuNotes {
  if (!Array.isArray(notes) || notes.length !== GRID_SIZE) {
    return false;
  }

  return notes.every(
    (row) =>
      Array.isArray(row) &&
      row.length === GRID_SIZE &&
      row.every(
        (cell) =>
          Array.isArray(cell) &&
          cell.every(
            (value) =>
              Number.isInteger(value) &&
              value >= 1 &&
              value <= 9
          ) &&
          new Set(cell).size === cell.length
      )
  );
}

/**
 * Validates the difficulty setting.
 */
function isValidDifficulty(
  difficulty: unknown
): difficulty is SavedSudokuGame["difficulty"] {
  return (
    difficulty === "easy" ||
    difficulty === "medium" ||
    difficulty === "hard"
  );
}

/**
 * Validates mistakes stored in a save.
 */
function isValidMistakes(
  mistakes: unknown
): mistakes is SavedSudokuGame["mistakes"] {
  if (!Array.isArray(mistakes)) return false;

  return mistakes.every(
    (mistake) =>
      mistake !== null &&
      typeof mistake === "object" &&
      Number.isInteger(mistake.row) &&
      mistake.row >= 0 &&
      mistake.row < GRID_SIZE &&
      Number.isInteger(mistake.col) &&
      mistake.col >= 0 &&
      mistake.col < GRID_SIZE &&
      Number.isInteger(mistake.value) &&
      mistake.value >= 1 &&
      mistake.value <= 9
  );
}

/**
 * Validates a complete saved game.
 */
function isValidSave(data: unknown): data is SavedSudokuGame {
  if (!data || typeof data !== "object") {
    return false;
  }

  const save = data as Record<string, unknown>;

  if (
    save.version !== 1 ||
    !isValidBoard(save.puzzle) ||
    !isValidBoard(save.solution) ||
    !isValidBoard(save.board) ||
    !isValidNotes(save.notes) ||
    !isValidDifficulty(save.difficulty) ||
    !isValidMistakes(save.mistakes) ||
    !Number.isSafeInteger(save.hintsUsed) ||
    (save.hintsUsed as number) < 0 ||
    (save.hintsUsed as number) > MAX_HINTS ||
    (save.status !== "playing" && save.status !== "completed")
  ) {
    return false;
  }

  const puzzle = save.puzzle as SudokuBoard;
  const solution = save.solution as SudokuBoard;
  const board = save.board as SudokuBoard;
  const notes = save.notes as SudokuNotes;

  // The solution must be a complete, valid Sudoku board.
  if (!isBoardValid(solution)) return false;

  // Original clues must agree with the solution.
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (
        puzzle[row][col] !== EMPTY_CELL &&
        puzzle[row][col] !== solution[row][col]
      ) {
        return false;
      }

      // Original clues must never be modified.
      if (
        puzzle[row][col] !== EMPTY_CELL &&
        board[row][col] !== puzzle[row][col]
      ) {
        return false;
      }

      // Notes should only exist in empty cells.
      if (
        board[row][col] !== EMPTY_CELL &&
        notes[row][col].length > 0
      ) {
        return false;
      }
    }
  }

  // Every recorded mistake must match the current board.
  for (const mistake of save.mistakes as SavedSudokuGame["mistakes"]) {
    if (
      puzzle[mistake.row][mistake.col] !== EMPTY_CELL ||
      board[mistake.row][mistake.col] !== mistake.value
    ) {
      return false;
    }
  }

  // A completed game must actually be solved.
  if (
    save.status === "completed" &&
    !isPuzzleSolved(board, solution)
  ) {
    return false;
  }

  return true;
}

/**
 * Saves the current Sudoku game.
 */
export function saveSudokuGame(state: SudokuGameState): void {
  if (typeof window === "undefined") return;

  const save: SavedSudokuGame = {
    version: 1,
    puzzle: state.puzzle,
    solution: state.solution,
    board: state.board,
    notes: state.notes,
    difficulty: state.difficulty,
    mistakes: state.mistakes,
    hintsUsed: state.hintsUsed,
    status: state.status,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Storage may be unavailable or full.
    // The game remains playable in memory.
  }
}

/**
 * Loads and validates a saved Sudoku game.
 */
export function loadSudokuGame(): SavedSudokuGame | null {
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

/**
 * Removes the saved Sudoku game.
 */
export function clearSavedSudokuGame(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}
