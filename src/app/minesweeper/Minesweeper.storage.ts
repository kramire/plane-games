import type {
  Board,
  Difficulty,
  GameState,
  SavedGame,
} from "./Minesweeper.types"

import {
  DIFFICULTY_CONFIG,
  SAVE_VERSION,
  STORAGE_KEY,
} from "./Minesweeper.constants"

function isDifficulty(value: unknown): value is Difficulty {
  return value === "easy" || value === "medium" || value === "hard"
}

function isValidBoard(board: unknown, difficulty: Difficulty): board is Board {
  if (!Array.isArray(board)) return false

  const { rows, cols } = DIFFICULTY_CONFIG[difficulty]

  if (board.length !== rows) return false

  return board.every(
    (row) =>
      Array.isArray(row) &&
      row.length === cols &&
      row.every(
        (cell) =>
          cell !== null &&
          typeof cell === "object" &&
          typeof cell.isMine === "boolean" &&
          typeof cell.isRevealed === "boolean" &&
          typeof cell.isFlagged === "boolean" &&
          Number.isInteger(cell.adjacentMines) &&
          cell.adjacentMines >= 0 &&
          cell.adjacentMines <= 8,
      ),
  )
}

function isValidBestTimes(
  value: unknown,
): value is Record<Difficulty, number | null> {
  if (!value || typeof value !== "object") return false

  const times = value as Record<string, unknown>

  return ["easy", "medium", "hard"].every((difficulty) => {
    const time = times[difficulty]

    return (
      time === null || (Number.isSafeInteger(time) && (time as number) >= 0)
    )
  })
}

function isValidSave(data: unknown): data is SavedGame {
  if (!data || typeof data !== "object") return false

  const save = data as Record<string, unknown>

  if (!isDifficulty(save.difficulty)) return false

  if (!isValidBoard(save.board, save.difficulty)) return false

  if (
    save.version !== SAVE_VERSION ||
    !["ready", "playing", "won", "lost"].includes(save.status as string) ||
    typeof save.minesPlaced !== "boolean" ||
    !Number.isSafeInteger(save.flagsUsed) ||
    !Number.isSafeInteger(save.revealedCount) ||
    !Number.isSafeInteger(save.elapsedTime) ||
    (save.flagsUsed as number) < 0 ||
    (save.revealedCount as number) < 0 ||
    (save.elapsedTime as number) < 0 ||
    !isValidBestTimes(save.bestTimes)
  ) {
    return false
  }

  const board = save.board as Board

  const actualFlags = board.flat().filter((cell) => cell.isFlagged).length

  const actualRevealed = board
    .flat()
    .filter((cell) => cell.isRevealed && !cell.isMine).length

  const actualMines = board.flat().filter((cell) => cell.isMine).length

  const expectedMines = DIFFICULTY_CONFIG[save.difficulty].mines

  if (actualFlags !== save.flagsUsed || actualRevealed !== save.revealedCount) {
    return false
  }

  if (save.minesPlaced ? actualMines !== expectedMines : actualMines !== 0) {
    return false
  }

  if (save.status === "ready" && save.minesPlaced) return false

  if (save.status === "playing" && !save.minesPlaced) return false

  if ((save.status === "won" || save.status === "lost") && !save.minesPlaced) {
    return false
  }

  return true
}

export function saveGame(game: GameState): void {
  if (typeof window === "undefined") return

  const save: SavedGame = {
    version: SAVE_VERSION,
    difficulty: game.difficulty,
    board: game.board,
    status: game.status,
    minesPlaced: game.minesPlaced,
    flagsUsed: game.flagsUsed,
    revealedCount: game.revealedCount,
    elapsedTime: game.elapsedTime,
    bestTimes: game.bestTimes,
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save))
  } catch {
    // Storage may be unavailable or full.
    // The game remains playable in memory.
  }
}

export function loadGame(): SavedGame | null {
  if (typeof window === "undefined") return null

  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) return null

    const parsed: unknown = JSON.parse(raw)

    if (!isValidSave(parsed)) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }

    return parsed
  } catch {
    return null
  }
}

export function clearSavedGame(): void {
  if (typeof window === "undefined") return

  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }
}
