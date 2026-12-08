
"use client";

import type {
  SudokuBoard as SudokuBoardType,
  SudokuCellPosition,
  SudokuNotes,
} from "../Sudoku.types";

import { Cell } from "./Cell";

interface Props {
  board: SudokuBoardType;
  puzzle: SudokuBoardType;
  notes: SudokuNotes;
  selectedCell: SudokuCellPosition | null;
  mistakes: Array<{
    row: number;
    col: number;
    value: number;
  }>;
  onSelectCell: (position: SudokuCellPosition) => void;
}

export function Board({
  board,
  puzzle,
  notes,
  selectedCell,
  mistakes,
  onSelectCell,
}: Props) {
  function isMistake(
    row: number,
    col: number
  ): boolean {
    return mistakes.some(
      (mistake) =>
        mistake.row === row && mistake.col === col
    );
  }

  return (
    <div
      role="group"
      aria-label="Sudoku board"
      className="
        w-full overflow-hidden
        rounded-[5px]
        border-2 border-[#aeb9a5]
        bg-[#aeb9a5]
        shadow-sm
      "
    >
      <div className="grid grid-cols-9">
        {board.map((row, rowIndex) =>
          row.map((value, colIndex) => {
            const position = {
              row: rowIndex,
              col: colIndex,
            };

            const isSelected =
              selectedCell?.row === rowIndex &&
              selectedCell?.col === colIndex;

            return (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                position={position}
                value={value}
                notes={notes[rowIndex][colIndex]}
                isGiven={puzzle[rowIndex][colIndex] !== 0}
                isSelected={isSelected}
                isMistake={isMistake(
                  rowIndex,
                  colIndex
                )}
                onClick={onSelectCell}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
