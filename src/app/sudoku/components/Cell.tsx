
"use client";

import type {
  SudokuCellPosition,
} from "../Sudoku.types";

interface Props {
  position: SudokuCellPosition;
  value: number;
  notes: number[];
  isGiven: boolean;
  isSelected: boolean;
  isMistake: boolean;
  onClick: (position: SudokuCellPosition) => void;
}

export function Cell({
  position,
  value,
  notes,
  isGiven,
  isSelected,
  isMistake,
  onClick,
}: Props) {
  const { row, col } = position;

  const backgroundColor = isSelected
    ? "bg-[#dce6d5]"
    : "bg-[#fbfaf6]";

  const borderRight =
    col === 2 || col === 5
      ? "border-r-[2px] border-r-[#aeb9a5]"
      : "border-r border-r-[#e4e3db]";

  const borderBottom =
    row === 2 || row === 5
      ? "border-b-[2px] border-b-[#aeb9a5]"
      : "border-b border-b-[#e4e3db]";

  return (
    <button
      type="button"
      onClick={() => onClick(position)}
      aria-label={
        `Row ${row + 1}, column ${col + 1}, ${value === 0 ? "empty" : value
        }${isGiven ? ", original clue" : ""}`
      }
      aria-pressed={isSelected}
      className={`
        relative flex aspect-square min-w-0
        items-center justify-center
        ${backgroundColor}
        ${borderRight}
        ${borderBottom}
        transition-colors duration-100
        focus-visible:z-10
        focus-visible:outline-2
        focus-visible:outline-[#74896e]
        focus-visible:outline-offset-[-2px]
        active:bg-[#dce6d5]
      `}
    >
      {value !== 0 ? (
        <span
          className={`
            text-[clamp(16px,5vw,25px)]
            font-semibold leading-none
            ${isMistake
              ? "text-[#c45e52]"
              : isGiven
                ? "text-[#454d41]"
                : "text-[#74896e]"
            }
          `}
        >
          {value}
        </span>
      ) : (
        <span className="grid h-full w-full grid-cols-3 grid-rows-3 p-[2px]">
          {Array.from({ length: 9 }, (_, index) => {
            const note = index + 1;

            return (
              <span
                key={note}
                className="
                  flex items-center justify-center
                  text-[clamp(7px,2vw,11px)]
                  font-medium leading-none
                  text-[#879080]
                "
              >
                {notes.includes(note) ? note : ""}
              </span>
            );
          })}
        </span>
      )}

      {isMistake && (
        <span
          aria-hidden="true"
          className="absolute inset-0 border-2 border-[#d98b7e] pointer-events-none"
        />
      )}
    </button>
  );
}
