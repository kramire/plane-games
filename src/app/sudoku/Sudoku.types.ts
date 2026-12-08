
export type SudokuValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type SudokuRow = Array<SudokuValue>;

export type SudokuBoard = Array<SudokuRow>;

export type SudokuDifficulty = "easy" | "medium" | "hard";

export type SudokuCellPosition = {
  row: number;
  col: number;
};

export type SudokuNotes = Array<Array<Array<number>>>;

export type SudokuMistake = SudokuCellPosition & {
  value: number;
};

export type SudokuGameStatus = "playing" | "completed";

export type SudokuSnapshot = {
  board: SudokuBoard;
  notes: SudokuNotes;
  mistakes: Array<SudokuMistake>;
  hintsUsed: number;
  status: SudokuGameStatus;
};

export type SudokuGameState = SudokuSnapshot & {
  puzzle: SudokuBoard;
  solution: SudokuBoard;
  difficulty: SudokuDifficulty;
  selectedCell: SudokuCellPosition | null;
  isPencilMode: boolean;
  canUndo: boolean;
  previousState: SudokuSnapshot | null;
};

export type SavedSudokuGame = {
  version: 1;
  puzzle: SudokuBoard;
  solution: SudokuBoard;
  board: SudokuBoard;
  notes: SudokuNotes;
  difficulty: SudokuDifficulty;
  mistakes: Array<SudokuMistake>;
  hintsUsed: number;
  status: SudokuGameStatus;
};
