
"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  HangmanState,
} from "./Hangman.types";

import {
  createGame,
  guessLetter,
  startNewGame,
} from "./Hangman.logic";

import {
  loadGame,
  saveGame,
} from "./Hangman.storage";

interface UseHangmanReturn {
  game: HangmanState | null;
  isReady: boolean;
  guess: (letter: string) => void;
  newGame: () => void;
}

export function useHangman(): UseHangmanReturn {
  const [game, setGame] = useState<HangmanState | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedGame = loadGame();

    setGame(savedGame ?? createGame());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady || !game) return;

    saveGame(game);
  }, [game, isReady]);

  const guess = useCallback((letter: string) => {
    setGame((current) => {
      if (!current) return current;

      return guessLetter(current, letter);
    });
  }, []);

  const newGame = useCallback(() => {
    setGame((current) => {
      if (!current) return current;

      return startNewGame(current);
    });
  }, []);

  return {
    game,
    isReady,
    guess,
    newGame,
  };
}
