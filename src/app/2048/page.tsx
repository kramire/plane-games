
"use client";

import { useRef } from "react";
import {
  RotateCcw,
  Undo2,
} from "lucide-react";

import { use2048 } from "./use2048";

import { GameButton } from "../components/GameButton";
import { GameHeader } from "../components/GameHeader";
import { GameScore } from "../components/GameScore";
import { Board } from "./components/Board";
import { GameOverlay } from "../components/GameOverlay";

export default function Game2048Page() {
  const {
    game,
    isReady,
    move,
    undo,
    restart,
    continueGame,
  } = use2048();

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  function handleTouchStart(
    event: React.TouchEvent<HTMLDivElement>
  ) {
    const touch = event.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(
    event: React.TouchEvent<HTMLDivElement>
  ) {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    touchStart.current = null;

    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 30) {
      return;
    }

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      move(deltaX > 0 ? "right" : "left");
    } else {
      move(deltaY > 0 ? "down" : "up");
    }
  }

  if (!isReady) {
    return (
      <div>
        Preparing your game...
      </div>
    );
  }


  return (
    <main className="min-h-screen w-full px-4 py-8 text-[#343a32] sm:px-6">
      <div className="mx-auto w-full max-w-[480px]">
        <GameHeader
          title="2048"
          subtitle="Join the numbers. Reach 2048."
        />

        <GameScore
          score={game.score}
          bestScore={game.bestScore}
        />

        <Board
          board={game.board}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {game.hasWon && !game.keepPlaying && (
            <GameOverlay
              title="You made it!"
              description="You reached 2048."
              onPrimary={continueGame}
              primaryLabel="Keep playing"
              onSecondary={restart}
            />
          )}

          {game.isGameOver && (
            <GameOverlay
              title="Game over"
              description="No more moves available."
              onPrimary={restart}
              primaryLabel="Try again"
            />
          )}
        </Board>

        <div className="mt-5 flex gap-3">
          <GameButton
            onClick={undo}
            disabled={!game.canUndo}
          >
            <Undo2 size={17} />
            Undo
          </GameButton>

          <GameButton
            variant="primary"
            onClick={restart}
            className="flex-1"
          >
            <RotateCcw size={17} />
            New game
          </GameButton>
        </div>

        <p className="mt-5 text-center text-xs text-[#92978d]">
          Use your arrow keys or swipe to move the tiles.
        </p>
      </div>
    </main>
  );
}
