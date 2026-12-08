"use client"

import { useState } from "react"

import { GameHeader } from "../components/GameHeader"
import { GameOverlay } from "../components/GameOverlay"
import { Controls } from "./components/Controls"

import { useMinesweeper } from "./useMinesweeper"

import { Board } from "./components/Board"

import type { Position } from "./Minesweeper.types"
import { DIFFICULTY_CONFIG } from "./Minesweeper.constants"

export default function MinesweeperPage() {
  const { game, isReady, reveal, toggleFlag, undo, restart, newGame } =
    useMinesweeper()

  const [flagMode, setFlagMode] = useState(false)

  function handleCellAction(position: Position) {
    if (flagMode) {
      toggleFlag(position)
    } else {
      reveal(position)
    }
  }

  const totalMines = DIFFICULTY_CONFIG[game.difficulty].mines
  const minesRemaining = totalMines - game.flagsUsed

  return (
    <main className="game-page">
      <div className="game-content">
        <GameHeader
          title="Minesweeper"
          subtitle="Find the mines. Trust your instincts."
        />
        <Controls
          difficulty={game.difficulty}
          flagMode={flagMode}
          canUndo={game.canUndo}
          isReady={isReady}
          onDifficultyChange={(difficulty) => {
            newGame(difficulty)
            setFlagMode(false)
          }}
          onFlagModeChange={setFlagMode}
          onUndo={undo}
          onRestart={() => {
            restart()
            setFlagMode(false)
          }}
        />

        <div className="relative w-full">
          {!isReady ? (
            <div className="grid aspect-square w-full place-items-center rounded-xl bg-[#eeefe8]">
              <p className="text-sm text-[#92978d]">Preparing your game...</p>
            </div>
          ) : (
            <>
              <p className="mb-2 text-right text-xs font-semibold text-[#858b7e]">
                <span className="text-[#74896e]">{minesRemaining}</span> mines
                remaining
              </p>
              <Board
                board={game.board}
                onReveal={handleCellAction}
                onToggleFlag={toggleFlag}
              />
            </>
          )}

          {isReady && game.status === "won" && (
            <GameOverlay
              title="You did it!"
              description={`Cleared the board in ${Math.floor(
                game.elapsedTime / 60,
              )}:${String(game.elapsedTime % 60).padStart(2, "0")}.`}
              primaryLabel="Play again"
              onPrimary={restart}
            />
          )}

          {isReady && game.status === "lost" && (
            <GameOverlay
              title="Boom!"
              description="You found a mine. Better luck next time."
              primaryLabel="Try again"
              onPrimary={restart}
            />
          )}
        </div>

        <p className="text-center text-xs text-[#92978d]">
          {flagMode
            ? "Tap a cell to place or remove a flag."
            : "Tap to reveal a cell. Switch to flag mode to mark a mine."}
        </p>
      </div>
    </main>
  )
}
