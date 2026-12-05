
"use client";

import { useEffect } from "react";
import { RotateCcw, Lightbulb, Trophy } from "lucide-react";

import { useHangman } from "./useHangman";

import { Drawing } from "./components/Drawing";
import { WordDisplay } from "./components/WordDisplay";
import { Keyboard } from "./components/Keyboard";

import { GameHeader } from "../components/GameHeader";
import { GameButton } from "../components/GameButton";

import { HINT_UNLOCK_GUESSES } from "./Hangman.logic";

export default function GameHangmanPage() {
  const { game, isReady, guess, newGame } = useHangman();

  // Physical keyboard support
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      if (event.target instanceof HTMLElement) {
        const tag = event.target.tagName;

        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          event.target.isContentEditable
        ) {
          return;
        }
      }

      if (/^[a-zA-Z]$/.test(event.key)) {
        guess(event.key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [guess]);

  if (!isReady || !game) {
    return (
      <main className="grid min-h-screen place-items-center text-sm text-[#858b7e]">
        Preparing your game...
      </main>
    );
  }

  const isWon = game.status === "won";
  const isLost = game.status === "lost";
  const isFinished = isWon || isLost;

  const showHint =
    game.wrongGuesses >= HINT_UNLOCK_GUESSES;

  return (
    <main className="min-h-screen w-full px-4 py-8 text-[#343a32] sm:px-6">
      <div className="mx-auto w-full max-w-[480px]">
        <GameHeader
          title="Hangman"
          subtitle="Find the hidden word before it's too late."
          category="WORD GAME"
        />

        {/* Score */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#f0f0e9] p-3 text-center">
            <p className="text-[10px] font-bold tracking-widest text-[#898e82]">
              SCORE
            </p>
            <p className="mt-1 text-2xl font-bold text-[#454d41]">
              {game.score}
            </p>
          </div>

          <div className="rounded-2xl bg-[#f0f0e9] p-3 text-center">
            <p className="text-[10px] font-bold tracking-widest text-[#898e82]">
              BEST
            </p>
            <p className="mt-1 text-2xl font-bold text-[#454d41]">
              {game.bestScore}
            </p>
          </div>
        </div>

        {/* Category and difficulty */}
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-[#e8ede7] px-3 py-1.5 text-xs font-semibold text-[#71836b]">
            {game.category}
          </span>

          <span className="text-xs font-semibold capitalize text-[#858b7e]">
            {game.difficulty}
          </span>
        </div>

        {/* Drawing */}
        <Drawing wrongGuesses={game.wrongGuesses} />

        {/* Remaining guesses */}
        <div className="my-4 flex items-center justify-between">
          <span className="text-sm text-[#858b7e]">
            Incorrect guesses
          </span>

          <span className="text-sm font-bold text-[#454d41]">
            {game.wrongGuesses} / {game.maxWrongGuesses}
          </span>
        </div>

        {/* Word */}
        <div className="my-7">
          <WordDisplay
            word={game.word}
            guessedLetters={game.guessedLetters}
            revealAll={isLost}
          />
        </div>

        {/* Hint */}
        {showHint && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-[#f0f0e9] p-4">
            <Lightbulb
              size={19}
              className="mt-0.5 shrink-0 text-[#9b9b69]"
            />

            <div>
              <p className="mb-1 text-[10px] font-bold tracking-widest text-[#898e82]">
                HINT
              </p>
              <p className="text-sm text-[#62695d]">
                {game.hint}
              </p>
            </div>
          </div>
        )}

        {/* Result */}
        {isFinished && (
          <div className="mb-5 rounded-2xl bg-[#e8ede7] p-5 text-center">
            {isWon ? (
              <>
                <Trophy
                  size={30}
                  className="mx-auto mb-2 text-[#71836b]"
                />
                <h2 className="text-xl font-bold text-[#454d41]">
                  Fantastic!
                </h2>
                <p className="mt-1 text-sm text-[#71836b]">
                  You guessed the word!
                </p>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-[#454d41]">
                  Better luck next time!
                </h2>
                <p className="mt-2 text-sm text-[#71836b]">
                  The word was{" "}
                  <strong>{game.word}</strong>
                </p>
              </>
            )}

            <p className="mt-2 text-sm font-semibold text-[#454d41]">
              {isWon
                ? `+${game.score} points`
                : "Keep practicing!"}
            </p>
          </div>
        )}

        {/* Keyboard */}
        <div className="mb-5">
          <Keyboard
            guessedLetters={game.guessedLetters}
            word={game.word}
            disabled={isFinished}
            onGuess={guess}
          />
        </div>

        {/* Restart */}
        {isFinished && (
          <GameButton
            variant="primary"
            onClick={newGame}
            className="w-full"
          >
            <RotateCcw size={17} />
            Play again
          </GameButton>
        )}

        <p className="mt-5 text-center text-xs text-[#92978d]">
          Tap a letter or use your physical keyboard.
        </p>
      </div>
    </main>
  );
}
