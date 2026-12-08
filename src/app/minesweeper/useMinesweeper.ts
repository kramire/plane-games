"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type {
  Difficulty,
  GameState,
  SavedGame,
  Position,
} from "./Minesweeper.types"

import {
  changeDifficulty,
  createGame,
  restartGame,
  revealCell,
  toggleFlag,
  undo,
} from "./Minesweeper.logic"

import { loadGame, saveGame } from "./Minesweeper.storage"

function restoreGame(saved: SavedGame): GameState {
  return {
    ...saved,
    previousState: null,
    canUndo: false,
  }
}

export function useMinesweeper() {
  const [game, setGame] = useState<GameState>(() => createGame())

  const [isReady, setIsReady] = useState(false)

  const gameRef = useRef(game)

  // Keep the ref synchronized with the latest game.
  useEffect(() => {
    gameRef.current = game
  }, [game])

  // Load saved game after mounting.
  useEffect(() => {
    const saved = loadGame()

    if (saved) {
      const restored = restoreGame(saved)

      // Hydration from localStorage is intentional.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGame(restored)
    }

    setIsReady(true)
  }, [])

  // Save meaningful game changes, not every timer tick.
  useEffect(() => {
    if (!isReady) return

    saveGame(game)
  }, [
    game.board,
    game.status,
    game.difficulty,
    game.minesPlaced,
    game.flagsUsed,
    game.revealedCount,
    game.bestTimes,
    isReady,
  ])

  // Keep the latest timer value in storage when leaving the app.
  useEffect(() => {
    if (!isReady) return

    function handlePageHide() {
      saveGame(gameRef.current)
    }

    window.addEventListener("pagehide", handlePageHide)

    return () => {
      window.removeEventListener("pagehide", handlePageHide)
    }
  }, [isReady])

  // Timer.
  useEffect(() => {
    if (!isReady || game.status !== "playing") return

    const interval = window.setInterval(() => {
      setGame((current) => ({
        ...current,
        elapsedTime: current.elapsedTime + 1,
      }))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [isReady, game.status])

  const handleReveal = useCallback((position: Position) => {
    setGame((current) => revealCell(current, position))
  }, [])

  const handleToggleFlag = useCallback((position: Position) => {
    setGame((current) => toggleFlag(current, position))
  }, [])

  const handleUndo = useCallback(() => {
    setGame((current) => undo(current))
  }, [])

  const handleRestart = useCallback(() => {
    setGame((current) => restartGame(current))
  }, [])

  const handleNewGame = useCallback((difficulty: Difficulty) => {
    setGame((current) => changeDifficulty(current, difficulty))
  }, [])

  return {
    game,
    isReady,
    reveal: handleReveal,
    toggleFlag: handleToggleFlag,
    undo: handleUndo,
    restart: handleRestart,
    newGame: handleNewGame,
  }
}
