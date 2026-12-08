import type { Board, Cell, Position } from "./Minesweeper.types"

import { ADJACENT_DIRECTIONS, DIFFICULTY_CONFIG } from "./Minesweeper.constants"

import type { Difficulty } from "./Minesweeper.types"

export function createEmptyCell(): Cell {
  return {
    isMine: false,
    isRevealed: false,
    isFlagged: false,
    adjacentMines: 0,
  }
}

export function createEmptyBoard(difficulty: Difficulty): Board {
  const { rows, cols } = DIFFICULTY_CONFIG[difficulty]

  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => createEmptyCell()),
  )
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((cell) => ({ ...cell })))
}

export function isValidPosition(board: Board, position: Position): boolean {
  const { row, col } = position

  return row >= 0 && row < board.length && col >= 0 && col < board[row].length
}

export function getAdjacentPositions(
  board: Board,
  position: Position,
): Array<Position> {
  return ADJACENT_DIRECTIONS.map(([rowOffset, colOffset]) => ({
    row: position.row + rowOffset,
    col: position.col + colOffset,
  })).filter((neighbor) => isValidPosition(board, neighbor))
}

export function countMines(board: Board): number {
  return board.reduce(
    (total, row) => total + row.filter((cell) => cell.isMine).length,
    0,
  )
}

export function countFlags(board: Board): number {
  return board.reduce(
    (total, row) => total + row.filter((cell) => cell.isFlagged).length,
    0,
  )
}

export function countRevealedSafeCells(board: Board): number {
  return board.reduce(
    (total, row) =>
      total + row.filter((cell) => cell.isRevealed && !cell.isMine).length,
    0,
  )
}

export function boardsAreEqual(first: Board, second: Board): boolean {
  if (
    first.length !== second.length ||
    first.some((row, index) => row.length !== second[index].length)
  ) {
    return false
  }

  return first.every((row, rowIndex) =>
    row.every((cell, colIndex) => {
      const other = second[rowIndex][colIndex]

      return (
        cell.isMine === other.isMine &&
        cell.isRevealed === other.isRevealed &&
        cell.isFlagged === other.isFlagged &&
        cell.adjacentMines === other.adjacentMines
      )
    }),
  )
}
