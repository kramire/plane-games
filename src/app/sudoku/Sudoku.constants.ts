
import type { SudokuDifficulty } from "./Sudoku.types";

export const GRID_SIZE = 9;
export const BOX_SIZE = 3;
export const EMPTY_CELL = 0;

export const MAX_HINTS = 3;

export const DIFFICULTY_CONFIG: Record<
  SudokuDifficulty,
  {
    label: string;
    clues: number;
  }
> = {
  easy: {
    label: "Easy",
    clues: 40,
  },
  medium: {
    label: "Medium",
    clues: 32,
  },
  hard: {
    label: "Hard",
    clues: 26,
  },
};

export const VALID_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9,
] as const;
