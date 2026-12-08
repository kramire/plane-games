
import {
  BOX_SIZE,
  EMPTY_CELL,
  GRID_SIZE,
  VALID_NUMBERS,
} from "./Sudoku.constants";

import type {
  SudokuBoard,
  SudokuCellPosition,
  SudokuMistake,
} from "./Sudoku.types";

import {
  getBoxStart,
  isValidPosition,
} from "./Sudoku.utils";

/**
 * Checks whether a number can be placed at a given position.
 *
 * The cell itself is ignored when checking for duplicates.
 */
export function isValidMove(
  board: SudokuBoard,
  position: SudokuCellPosition,
  value: number
): boolean {
  if (!isValidPosition(position)) return false;

  if (
    !Number.isInteger(value) ||
    value < 1 ||
    value > 9
  ) {
    return false;
  }

  const { row, col } = position;

  // Check row.
  for (let index = 0; index < GRID_SIZE; index++) {
    if (index !== col && board[row][index] === value) {
      return false;
    }
  }

  // Check column.
  for (let index = 0; index < GRID_SIZE; index++) {
    if (index !== row && board[index][col] === value) {
      return false;
    }
  }

  // Check 3x3 box.
  const boxStart = getBoxStart(position);

  for (let r = 0; r < BOX_SIZE; r++) {
    for (let c = 0; c < BOX_SIZE; c++) {
      const currentRow = boxStart.row + r;
      const currentCol = boxStart.col + c;

      if (
        currentRow !== row &&
        currentCol !== col &&
        board[currentRow][currentCol] === value
      ) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Returns all numbers that can legally be placed
 * in a given empty cell.
 */
export function getCandidates(
  board: SudokuBoard,
  position: SudokuCellPosition
): number[] {
  if (!isValidPosition(position)) return [];

  if (board[position.row][position.col] !== EMPTY_CELL) {
    return [];
  }

  return VALID_NUMBERS.filter((value) =>
    isValidMove(board, position, value)
  );
}

/**
 * Finds duplicate values in the board.
 *
 * Returns every cell involved in a conflict.
 */
export function findConflicts(
  board: SudokuBoard
): SudokuCellPosition[] {
  const conflicts = new Map<string, SudokuCellPosition>();

  function addConflict(
    first: SudokuCellPosition,
    second: SudokuCellPosition
  ) {
    conflicts.set(`${first.row}-${first.col}`, first);
    conflicts.set(`${second.row}-${second.col}`, second);
  }

  // Check rows and columns.
  for (let index = 0; index < GRID_SIZE; index++) {
    for (let a = 0; a < GRID_SIZE; a++) {
      for (let b = a + 1; b < GRID_SIZE; b++) {
        const rowValueA = board[index][a];
        const rowValueB = board[index][b];

        if (
          rowValueA !== EMPTY_CELL &&
          rowValueA === rowValueB
        ) {
          addConflict(
            { row: index, col: a },
            { row: index, col: b }
          );
        }

        const colValueA = board[a][index];
        const colValueB = board[b][index];

        if (
          colValueA !== EMPTY_CELL &&
          colValueA === colValueB
        ) {
          addConflict(
            { row: a, col: index },
            { row: b, col: index }
          );
        }
      }
    }
  }

  // Check 3x3 boxes.
  for (let boxRow = 0; boxRow < GRID_SIZE; boxRow += BOX_SIZE) {
    for (let boxCol = 0; boxCol < GRID_SIZE; boxCol += BOX_SIZE) {
      const seen = new Map<number, SudokuCellPosition[]>();

      for (let r = 0; r < BOX_SIZE; r++) {
        for (let c = 0; c < BOX_SIZE; c++) {
          const position = {
            row: boxRow + r,
            col: boxCol + c,
          };

          const value = board[position.row][position.col];

          if (value === EMPTY_CELL) continue;

          const positions = seen.get(value) ?? [];
          positions.push(position);
          seen.set(value, positions);
        }
      }

      for (const positions of seen.values()) {
        if (positions.length > 1) {
          positions.forEach((position) => {
            conflicts.set(
              `${position.row}-${position.col}`,
              position
            );
          });
        }
      }
    }
  }

  return [...conflicts.values()];
}

/**
 * Checks whether the board contains any empty cells.
 */
export function isBoardComplete(
  board: SudokuBoard
): boolean {
  return board.every((row) =>
    row.every((value) => value !== EMPTY_CELL)
  );
}

/**
 * Checks whether a completed board follows all Sudoku rules.
 */
export function isBoardValid(
  board: SudokuBoard
): boolean {
  if (!isBoardComplete(board)) return false;

  return findConflicts(board).length === 0;
}

/**
 * Checks whether the player's board matches the solution.
 */
export function isPuzzleSolved(
  board: SudokuBoard,
  solution: SudokuBoard
): boolean {
  if (!isBoardComplete(board)) return false;

  return board.every((row, rowIndex) =>
    row.every(
      (value, colIndex) =>
        value === solution[rowIndex][colIndex]
    )
  );
}

/**
 * Finds incorrect values entered by the player.
 *
 * Original clues are excluded.
 */
export function findMistakes(
  board: SudokuBoard,
  puzzle: SudokuBoard,
  solution: SudokuBoard
): SudokuMistake[] {
  const mistakes: SudokuMistake[] = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const value = board[row][col];

      if (
        puzzle[row][col] === EMPTY_CELL &&
        value !== EMPTY_CELL &&
        value !== solution[row][col]
      ) {
        mistakes.push({
          row,
          col,
          value,
        });
      }
    }
  }

  return mistakes;
}
