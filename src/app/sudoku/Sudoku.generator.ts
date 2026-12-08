
import { DIFFICULTY_CONFIG, GRID_SIZE, EMPTY_CELL } from "./Sudoku.constants";

import type {
  SudokuBoard,
  SudokuCellPosition,
  SudokuDifficulty,
  SudokuValue,
} from "./Sudoku.types";

import { createEmptyBoard, cloneBoard } from "./Sudoku.utils";
import { getCandidates } from "./Sudoku.logic";

export type GeneratedPuzzle = {
  puzzle: SudokuBoard;
  solution: SudokuBoard;
};

/**
 * Randomises an array using Fisher-Yates shuffle.
 */
function shuffle<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/**
 * Finds the empty cell with the fewest possible candidates.
 *
 * This is called the Minimum Remaining Values heuristic.
 * It makes backtracking considerably more efficient.
 */
function findBestEmptyCell(
  board: SudokuBoard
): {
  position: SudokuCellPosition;
  candidates: number[];
} | null {
  let bestCell: {
    position: SudokuCellPosition;
    candidates: number[];
  } | null = null;

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (board[row][col] !== EMPTY_CELL) continue;

      const position = { row, col };
      const candidates = getCandidates(board, position);

      if (candidates.length === 0) {
        return {
          position,
          candidates: [],
        };
      }

      if (
        bestCell === null ||
        candidates.length < bestCell.candidates.length
      ) {
        bestCell = { position, candidates };

        if (candidates.length === 1) {
          return bestCell;
        }
      }
    }
  }

  return bestCell;
}

/**
 * Fills an empty board with a complete valid solution.
 *
 * The board is modified directly during recursion.
 */
function fillBoard(board: SudokuBoard): boolean {
  const emptyCell = findBestEmptyCell(board);

  if (emptyCell === null) {
    return true;
  }

  const { position, candidates } = emptyCell;

  if (candidates.length === 0) {
    return false;
  }

  const { row, col } = position;

  for (const value of shuffle(candidates)) {
    board[row][col] = value as SudokuValue;

    if (fillBoard(board)) {
      return true;
    }

    board[row][col] = EMPTY_CELL;
  }

  return false;
}

/**
 * Generates a complete, randomly arranged Sudoku solution.
 */
export function generateSolvedBoard(): SudokuBoard {
  const board = createEmptyBoard();

  if (!fillBoard(board)) {
    throw new Error("Unable to generate a Sudoku solution.");
  }

  return board;
}

/**
 * Counts the number of possible solutions.
 *
 * Stops searching once the specified limit is reached.
 *
 * For uniqueness checks, we only need to distinguish:
 * 0 solutions, 1 solution, or 2+ solutions.
 */
export function countSolutions(
  board: SudokuBoard,
  limit = 2
): number {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Solution limit must be a positive integer.");
  }

  const workingBoard = cloneBoard(board);

  function solve(): number {
    const emptyCell = findBestEmptyCell(workingBoard);

    if (emptyCell === null) {
      return 1;
    }

    if (emptyCell.candidates.length === 0) {
      return 0;
    }

    const { row, col } = emptyCell.position;
    let solutions = 0;

    for (const value of emptyCell.candidates) {
      workingBoard[row][col] = value as SudokuValue;

      solutions += solve();

      workingBoard[row][col] = EMPTY_CELL;

      if (solutions >= limit) {
        return limit;
      }
    }

    return solutions;
  }

  return solve();
}

/**
 * Creates a puzzle by removing numbers from a solution.
 *
 * A removal is kept only when the puzzle still has
 * exactly one possible solution.
 */
function removeClues(
  solution: SudokuBoard,
  targetClues: number
): SudokuBoard {
  const puzzle = cloneBoard(solution);

  const positions = shuffle(
    Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => ({
      row: Math.floor(index / GRID_SIZE),
      col: index % GRID_SIZE,
    }))
  );

  let remainingClues = GRID_SIZE * GRID_SIZE;

  for (const { row, col } of positions) {
    if (remainingClues <= targetClues) {
      break;
    }

    const originalValue = puzzle[row][col];

    puzzle[row][col] = EMPTY_CELL;

    const solutionCount = countSolutions(puzzle, 2);

    if (solutionCount === 1) {
      remainingClues--;
    } else {
      puzzle[row][col] = originalValue;
    }
  }

  return puzzle;
}

/**
 * Generates a complete Sudoku puzzle for the selected difficulty.
 */
export function generateSudokuPuzzle(
  difficulty: SudokuDifficulty
): GeneratedPuzzle {
  const solution = generateSolvedBoard();

  const targetClues = DIFFICULTY_CONFIG[difficulty].clues;

  const puzzle = removeClues(solution, targetClues);

  return {
    puzzle,
    solution,
  };
}
