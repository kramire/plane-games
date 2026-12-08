import type { Difficulty } from "./Minesweeper.types"

export const DIFFICULTY_CONFIG = {
  easy: {
    label: "Easy",
    rows: 9,
    cols: 9,
    mines: 10,
  },
  medium: {
    label: "Medium",
    rows: 16,
    cols: 16,
    mines: 40,
  },
  hard: {
    label: "Hard",
    rows: 16,
    cols: 30,
    mines: 99,
  },
} as const

export const DEFAULT_DIFFICULTY: Difficulty = "easy"

export const STORAGE_KEY = "plane-games:minesweeper"

export const SAVE_VERSION = 1

export const ADJACENT_DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
] as const
