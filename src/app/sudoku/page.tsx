
"use client";

import { useSudoku } from "./useSudoku";

import type { SudokuDifficulty } from "./Sudoku.types";

import { MAX_HINTS } from "./Sudoku.constants";

import { GameHeader } from "../components/GameHeader";
import { GameButton } from "../components/GameButton";
import { GameOverlay } from "../components/GameOverlay";

import { Board } from "./components/Board";
import { NumberPad } from "./components/NumberPad";
import { Toolbar } from "./components/Toolbar";

export default function SudokuPage() {
  const {
    game,
    isReady,
    selectCell,
    togglePencilMode,
    enterNumber,
    eraseCell,
    useHint,
    undo,
    newGame,
  } = useSudoku();

  function handleDifficultyChange(
    event: React.ChangeEvent<HTMLSelectElement>
  ) {
    newGame(event.target.value as SudokuDifficulty);
  }

  if (!isReady) {
    return (
      <main className="game-page">
        <div className="game-content">
          <GameHeader
            title="Sudoku"
            subtitle="A little logic goes a long way."
          />
          <div className="mt-8 animate-pulse rounded-xl bg-[#eeefe8] p-8 text-center text-sm text-[#858b7e]">
            Preparing your game...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="game-page">
      <div className="game-content">
        <GameHeader
          title="Sudoku"
          subtitle="Find the numbers. Trust your logic."
        />

        {/* Game information */}
        <div className="flex items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-2">
            <select
              value={game.difficulty}
              onChange={handleDifficultyChange}
              aria-label="Puzzle difficulty"
              className="
                rounded-lg bg-[#eeefe8] px-3 py-2
                text-sm font-semibold text-[#64705f]
                outline-none focus-visible:ring-2
                focus-visible:ring-[#74896e]
              "
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Sudoku board */}
        <div className="relative w-full">
          <Board
            board={game.board}
            puzzle={game.puzzle}
            notes={game.notes}
            selectedCell={game.selectedCell}
            mistakes={game.mistakes}
            onSelectCell={selectCell}
          />

          {game.status === "completed" && (
            <GameOverlay
              title="Beautifully done!"
              primaryLabel="Play again"
              onPrimary={() => newGame(game.difficulty)}
            />
          )}
        </div>

        {/* Game controls */}
        <div className="mt-5 flex flex-col gap-4 w-full">
          <Toolbar
            isPencilMode={game.isPencilMode}
            canUndo={game.canUndo}
            hintsUsed={game.hintsUsed}
            maxHints={MAX_HINTS}
            onTogglePencil={togglePencilMode}
            onErase={eraseCell}
            onHint={useHint}
            onUndo={undo}
          />

          <NumberPad
            board={game.board}
            onSelectNumber={enterNumber}
          />

          <GameButton
            variant="primary"
            onClick={() => newGame(game.difficulty)}
            className="w-full"
          >
            New puzzle
          </GameButton>
        </div>

        <p className="mt-5 text-center text-xs text-[#92978d]">
          Fill every row, column and 3×3 box with numbers 1–9.
        </p>
      </div>
    </main>
  );
}
