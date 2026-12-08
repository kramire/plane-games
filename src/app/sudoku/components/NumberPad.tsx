
"use client";

import type { SudokuBoard } from "../Sudoku.types";

interface Props {
  board: SudokuBoard;
  onSelectNumber: (value: number) => void;
}

export function NumberPad({ board, onSelectNumber }: Props) {
  function getCount(value: number) {
    return board.flat().filter((cell) => cell === value).length;
  }

  return (
    <div className="grid grid-cols-9 gap-1.5 w-full">
      {Array.from({ length: 9 }, (_, index) => {
        const value = index + 1;
        const completed = getCount(value) === 9;

        return (
          <button
            key={value}
            type="button"
            disabled={completed}
            onClick={() => onSelectNumber(value)}
            aria-label={`Enter ${value}`}
            className="
              flex aspect-[0.85] items-center justify-center
              rounded-lg
              bg-[#eeefe8]
              text-lg font-semibold text-[#647b5e]
              transition-all duration-150
              hover:bg-[#e2e8dc]
              active:scale-95
              disabled:opacity-30
            "
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}
