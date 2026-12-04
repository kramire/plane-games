
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type {
  Direction,
  GameState,
  SavedGame,
} from "./2048.types";

import {
  continueAfterWin,
  createGame,
  move,
  restartGame,
  undo,
} from "./2048.logic";

import {
  loadGame,
  saveGame,
} from "./2048.storage";

function restoreGame(saved: SavedGame): GameState {
  return {
    board: saved.board,
    score: saved.score,
    bestScore: saved.bestScore,
    hasWon: saved.hasWon,
    keepPlaying: saved.keepPlaying,
    isGameOver: saved.isGameOver,
    canUndo: false,
    previousState: null,
  };
}

export function use2048() {
  const [game, setGame] = useState<GameState>(() =>
    createGame()
  );

  const [isReady, setIsReady] = useState(false);

  // Load saved game after mounting.
  useEffect(() => {
    const saved = loadGame();

    if (saved) {
      setGame(restoreGame(saved));
    }

    setIsReady(true);
  }, []);

  // Save whenever the game changes.
  useEffect(() => {
    if (!isReady) return;

    saveGame(game);
  }, [game, isReady]);

  const handleMove = useCallback((direction: Direction) => {
    setGame((current) => move(current, direction));
  }, []);

  const handleUndo = useCallback(() => {
    setGame((current) => undo(current));
  }, []);

  const handleRestart = useCallback(() => {
    setGame((current) => restartGame(current));
  }, []);

  const handleContinue = useCallback(() => {
    setGame((current) => continueAfterWin(current));
  }, []);

  // Keyboard controls.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const directions: Record<string, Direction> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right",
      };

      const direction = directions[event.key];

      if (direction) {
        event.preventDefault();
        handleMove(direction);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleMove]);

  return {
    game,
    isReady,
    move: handleMove,
    undo: handleUndo,
    restart: handleRestart,
    continueGame: handleContinue,
  };
}
