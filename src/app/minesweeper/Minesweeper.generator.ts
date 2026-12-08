import type { Board, Position } from "./Minesweeper.types"

import { DIFFICULTY_CONFIG } from "./Minesweeper.constants"

import type { Difficulty } from "./Minesweeper.types"

import { cloneBoard, getAdjacentPositions } from "./Minesweeper.utils"

export function generateBoard(
  board: Board,
  firstPosition: Position,
  difficulty: Difficulty,
): Board {
  const nextBoard = cloneBoard(board)

  const { mines } = DIFFICULTY_CONFIG[difficulty]

  const protectedPositions = new Set<string>()

  protectedPositions.add(`${firstPosition.row},${firstPosition.col}`)

  getAdjacentPositions(nextBoard, firstPosition).forEach(({ row, col }) => {
    protectedPositions.add(`${row},${col}`)
  })

  const availablePositions: Array<Position> = []

  nextBoard.forEach((row, rowIndex) => {
    row.forEach((_, colIndex) => {
      const key = `${rowIndex},${colIndex}`

      if (!protectedPositions.has(key)) {
        availablePositions.push({
          row: rowIndex,
          col: colIndex,
        })
      }
    })
  })

  // Shuffle available positions using Fisher-Yates.
  for (let i = availablePositions.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1))

    ;[availablePositions[i], availablePositions[randomIndex]] = [
      availablePositions[randomIndex],
      availablePositions[i],
    ]
  }

  // Place mines.
  availablePositions.slice(0, mines).forEach(({ row, col }) => {
    nextBoard[row][col].isMine = true
  })

  // Calculate adjacent mine counts.
  nextBoard.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell.isMine) return

      const neighbors = getAdjacentPositions(nextBoard, {
        row: rowIndex,
        col: colIndex,
      })

      cell.adjacentMines = neighbors.filter(
        ({ row: neighborRow, col: neighborCol }) =>
          nextBoard[neighborRow][neighborCol].isMine,
      ).length
    })
  })

  return nextBoard
}
