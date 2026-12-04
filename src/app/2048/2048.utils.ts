
import type { Board } from "./2048.types";

export const BOARD_SIZE = 4;

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array(BOARD_SIZE).fill(0)
  );
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

export function getEmptyCells(board: Board) {
  const cells: { row: number; col: number }[] = [];

  board.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (value === 0) {
        cells.push({
          row: rowIndex,
          col: colIndex,
        });
      }
    });
  });

  return cells;
}

export function addRandomTile(board: Board): Board {
  const nextBoard = cloneBoard(board);
  const emptyCells = getEmptyCells(nextBoard);

  if (emptyCells.length === 0) {
    return nextBoard;
  }

  const randomIndex = Math.floor(
    Math.random() * emptyCells.length
  );

  const { row, col } = emptyCells[randomIndex];

  nextBoard[row][col] = Math.random() < 0.9 ? 2 : 4;

  return nextBoard;
}

export function createInitialBoard(): Board {
  let board = createEmptyBoard();

  board = addRandomTile(board);
  board = addRandomTile(board);

  return board;
}

export function boardsAreEqual(
  first: Board,
  second: Board
): boolean {
  return first.every((row, rowIndex) =>
    row.every(
      (value, colIndex) =>
        value === second[rowIndex][colIndex]
    )
  );
}
