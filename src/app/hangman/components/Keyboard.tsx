
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

interface Props {
  guessedLetters: Array<string>;
  word: string;
  disabled?: boolean;
  onGuess: (letter: string) => void;
}

export function Keyboard({
  guessedLetters,
  word,
  disabled = false,
  onGuess,
}: Props) {
  return (
    <div className="grid grid-cols-7 gap-2 sm:grid-cols-9">
      {letters.map((letter) => {
        const guessed = guessedLetters.includes(letter);
        const correct = word.includes(letter);

        return (
          <button
            key={letter}
            type="button"
            onClick={() => onGuess(letter)}
            disabled={guessed || disabled}
            aria-label={`Guess ${letter}`}
            aria-pressed={guessed}
            className={`
              flex aspect-square items-center justify-center
              rounded-xl text-sm font-bold transition-all
              active:scale-95
              ${!guessed
                ? "bg-[#eeefe8] text-[#50594a] hover:bg-[#e2e7dc]"
                : correct
                  ? "bg-[#dce9d7] text-[#71836b] opacity-80"
                  : "bg-[#f0e3df] text-[#b77d70] opacity-70"
              }
              disabled:cursor-not-allowed
            `}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
}
