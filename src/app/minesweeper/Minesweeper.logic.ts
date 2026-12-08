import type {
  Board,
  Difficulty,
  GameSnapshot,
  GameState,
  Position,
} from "./Minesweeper.types"

import { DIFFICULTY_CONFIG } from "./Minesweeper.constants"

import {
  cloneBoard,
  countFlags,
  countRevealedSafeCells,
  getAdjacentPositions,
  isValidPosition,
} from "./Minesweeper.utils"

import { generateBoard } from "./Minesweeper.generator"

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function createSnapshot(game: GameState): GameSnapshot {
  return {
    board: cloneBoard(game.board),
    status: game.status,
    minesPlaced: game.minesPlaced,
    flagsUsed: game.flagsUsed,
    revealedCount: game.revealedCount,
  }
}

function getBestTimes(): Record<Difficulty, number | null> {
  return {
    easy: null,
    medium: null,
    hard: null,
  }
}

function checkVictory(board: Board, difficulty: Difficulty): boolean {
  const { rows, cols, mines } = DIFFICULTY_CONFIG[difficulty]

  return countRevealedSafeCells(board) === rows * cols - mines
}

// --------------------------------------------------
// Game creation
// --------------------------------------------------

export function createGame(
  difficulty: Difficulty = "easy",
  bestTimes: Record<Difficulty, number | null> = getBestTimes(),
): GameState {
  const { rows, cols } = DIFFICULTY_CONFIG[difficulty]

  return {
    board: Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => ({
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      })),
    ),
    difficulty,
    status: "ready",
    minesPlaced: false,
    flagsUsed: 0,
    revealedCount: 0,
    elapsedTime: 0,
    bestTimes,
    previousState: null,
    canUndo: false,
  }
}

// --------------------------------------------------
// Reveal cells
// --------------------------------------------------

export function revealCell(game: GameState, position: Position): GameState {
  if (game.status === "won" || game.status === "lost") {
    return game
  }

  if (!isValidPosition(game.board, position)) {
    return game
  }

  const selectedCell = game.board[position.row][position.col]

  if (selectedCell.isRevealed || selectedCell.isFlagged) {
    return game
  }

  const previousState = createSnapshot(game)

  // Generate mines after the first click.
  const board = game.minesPlaced
    ? cloneBoard(game.board)
    : generateBoard(game.board, position, game.difficulty)

  const firstCell = board[position.row][position.col]

  firstCell.isRevealed = true

  // Hitting a mine ends the game.
  if (firstCell.isMine) {
    const revealedBoard = board.map((row) =>
      row.map((cell) => ({
        ...cell,
        isRevealed: cell.isMine || cell.isRevealed,
      })),
    )

    return {
      ...game,
      board: revealedBoard,
      status: "lost",
      minesPlaced: true,
      revealedCount: countRevealedSafeCells(revealedBoard),
      previousState,
      canUndo: true,
    }
  }

  // Flood fill when an empty cell is revealed.
  if (firstCell.adjacentMines === 0) {
    const queue: Array<Position> = [position]
    const visited = new Set<string>()

    while (queue.length > 0) {
      const current = queue.shift()!

      const key = `${current.row},${current.col}`

      if (visited.has(key)) continue

      visited.add(key)

      const neighbors = getAdjacentPositions(board, current)

      neighbors.forEach(({ row, col }) => {
        const cell = board[row][col]

        if (cell.isMine || cell.isFlagged || cell.isRevealed) {
          return
        }

        cell.isRevealed = true

        if (cell.adjacentMines === 0) {
          queue.push({ row, col })
        }
      })
    }
  }

  const revealedCount = countRevealedSafeCells(board)

  const hasWon = checkVictory(board, game.difficulty)

  const bestTimes = { ...game.bestTimes }

  if (hasWon) {
    const currentBest = bestTimes[game.difficulty]

    if (currentBest === null || game.elapsedTime < currentBest) {
      bestTimes[game.difficulty] = game.elapsedTime
    }
  }

  return {
    ...game,
    board,
    status: hasWon ? "won" : "playing",
    minesPlaced: true,
    revealedCount,
    bestTimes,
    previousState,
    canUndo: true,
  }
}

// --------------------------------------------------
// Flag cells
// --------------------------------------------------

export function toggleFlag(game: GameState, position: Position): GameState {
  if (game.status === "won" || game.status === "lost") {
    return game
  }

  if (!isValidPosition(game.board, position)) {
    return game
  }

  const cell = game.board[position.row][position.col]

  if (cell.isRevealed) {
    return game
  }

  const { mines } = DIFFICULTY_CONFIG[game.difficulty]

  // Don't allow more flags than the total number of mines.
  if (!cell.isFlagged && countFlags(game.board) >= mines) {
    return game
  }

  const previousState = createSnapshot(game)
  const board = cloneBoard(game.board)

  board[position.row][position.col].isFlagged =
    !board[position.row][position.col].isFlagged

  return {
    ...game,
    board,
    flagsUsed: countFlags(board),
    previousState,
    canUndo: true,
  }
}

// --------------------------------------------------
// Undo
// --------------------------------------------------

export function undo(game: GameState): GameState {
  if (!game.previousState) {
    return game
  }

  return {
    ...game,
    board: cloneBoard(game.previousState.board),
    status: game.previousState.status,
    minesPlaced: game.previousState.minesPlaced,
    flagsUsed: game.previousState.flagsUsed,
    revealedCount: game.previousState.revealedCount,
    previousState: null,
    canUndo: false,
  }
}

// --------------------------------------------------
// Restart
// --------------------------------------------------

export function restartGame(game: GameState): GameState {
  return createGame(game.difficulty, game.bestTimes)
}

// --------------------------------------------------
// Change difficulty
// --------------------------------------------------

export function changeDifficulty(
  game: GameState,
  difficulty: Difficulty,
): GameState {
  return createGame(difficulty, game.bestTimes)
}
