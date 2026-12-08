export type Difficulty = "easy" | "medium" | "hard"

export type GameStatus = "ready" | "playing" | "won" | "lost"

export type Cell = {
  isMine: boolean
  isRevealed: boolean
  isFlagged: boolean
  adjacentMines: number
}

export type Board = Array<Array<Cell>>

export type Position = {
  row: number
  col: number
}

export type GameSnapshot = {
  board: Board
  status: GameStatus
  minesPlaced: boolean
  flagsUsed: number
  revealedCount: number
}

export type GameState = GameSnapshot & {
  difficulty: Difficulty
  elapsedTime: number
  bestTimes: Record<Difficulty, number | null>
  previousState: GameSnapshot | null
  canUndo: boolean
}

export type SavedGame = {
  version: 1
  difficulty: Difficulty
  board: Board
  status: GameStatus
  minesPlaced: boolean
  flagsUsed: number
  revealedCount: number
  elapsedTime: number
  bestTimes: Record<Difficulty, number | null>
}
