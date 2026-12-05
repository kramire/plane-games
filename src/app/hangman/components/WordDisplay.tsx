
interface Props {
  word: string;
  guessedLetters: Array<string>;
  revealAll?: boolean;
}

export function WordDisplay({
  word,
  guessedLetters,
  revealAll = false,
}: Props) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      aria-label="Hidden word"
    >
      {word.split("").map((letter, index) => {
        const revealed =
          revealAll || guessedLetters.includes(letter);

        return (
          <div
            key={`${index}-${letter}`}
            className="flex h-12 w-9 items-center justify-center border-b-[3px] border-[#87977e] sm:h-14 sm:w-11"
          >
            <span className="text-2xl font-bold text-[#454d41]">
              {revealed ? letter : ""}
            </span>
          </div>
        );
      })}
    </div>
  );
}
