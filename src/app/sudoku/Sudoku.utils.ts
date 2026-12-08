
import {
  BOX_SIZE,
  EMPTY_CELL,
  GRID_SIZE,
} from "./Sudoku.constants";

import type {
  SudokuBoard,
  SudokuCellPosition,
  SudokuNotes,
  SudokuValue,
} from "./Sudoku.types";

/**
 * Creates an empty 9x9 Sudoku board.
 */
export function createEmptyBoard(): SudokuBoard {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from(
      { length: GRID_SIZE },
      () => EMPTY_CELL as SudokuValue
    )
  );
}

/**
 * Creates an empty 9x9 notes grid.
 */
export function createEmptyNotes(): SudokuNotes {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => [])
  );
}

/**
 * Creates a deep copy of a Sudoku board.
 */
export function cloneBoard(board: SudokuBoard): SudokuBoard {
  return board.map((row) => [...row]);
}

/**
 * Creates a deep copy of the notes grid.
 */
export function cloneNotes(notes: SudokuNotes): SudokuNotes {
  return notes.map((row) =>
    row.map((cell) => [...cell])
  );
}

/**
 * Checks whether two Sudoku boards are identical.
 */
export function boardsAreEqual(
  first: SudokuBoard,
  second: SudokuBoard
): boolean {
  return first.every((row, rowIndex) =>
    row.every(
      (value, colIndex) =>
        value === second[rowIndex][colIndex]
    )
  );
}

/**
 * Checks whether a position is inside the board.
 */
export function isValidPosition(
  position: SudokuCellPosition
): boolean {
  const { row, col } = position;

  return (
    Number.isInteger(row) &&
    Number.isInteger(col) &&
    row >= 0 &&
    row < GRID_SIZE &&
    col >= 0 &&
    col < GRID_SIZE
  );
}

/**
 * Returns the top-left position of a cell's 3x3 box.
 */
export function getBoxStart(position: SudokuCellPosition) {
  return {
    row: Math.floor(position.row / BOX_SIZE) * BOX_SIZE,
    col: Math.floor(position.col / BOX_SIZE) * BOX_SIZE,
  };
}

/**
 * Returns all cells belonging to a row, column and box.
 */
export function getRelatedCells(
  position: SudokuCellPosition
): SudokuCellPosition[] {
  const { row, col } = position;
  const boxStart = getBoxStart(position);

  const related = new Map<string, SudokuCellPosition>();

  for (let index = 0; index < GRID_SIZE; index++) {
    related.set(`${row}-${index}`, {
      row,
      col: index,
    });

    related.set(`${index}-${col}`, {
      row: index,
      col,
    });
  }

  for (let boxRow = 0; boxRow < BOX_SIZE; boxRow++) {
    for (let boxCol = 0; boxCol < BOX_SIZE; boxCol++) {
      const relatedPosition = {
        row: boxStart.row + boxRow,
        col: boxStart.col + boxCol,
      };

      related.set(
        `${relatedPosition.row}-${relatedPosition.col}`,
        relatedPosition
      );
    }
  }

  return [...related.values()];
}

/**
 * Checks whether a cell is one of the original clues.
 */
export function isGivenCell(
  puzzle: SudokuBoard,
  position: SudokuCellPosition
): boolean {
  return puzzle[position.row][position.col] !== EMPTY_CELL;
}
