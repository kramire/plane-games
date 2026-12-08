"use client"

import type { Board, Position } from "../Minesweeper.types"

import { Cell } from "./Cell"

interface Props {
  board: Board
  onReveal: (position: Position) => void
  onToggleFlag: (position: Position) => void
}

export function Board({ board, onReveal, onToggleFlag }: Props) {
  const cols = board[0]?.length ?? 0

  return (
    <div className="w-full overflow-x-auto overscroll-x-contain">
      <div
        className="grid gap-px border-2 border-[#aeb9a5] bg-[#aeb9a5] shadow-sm"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          width: "100%",
          minWidth: cols > 16 ? "480px" : undefined,
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              isRevealed={cell.isRevealed}
              onReveal={() =>
                onReveal({
                  row: rowIndex,
                  col: colIndex,
                })
              }
              onToggleFlag={() =>
                onToggleFlag({
                  row: rowIndex,
                  col: colIndex,
                })
              }
            />
          )),
        )}
      </div>
    </div>
  )
}
