"use client"

import { Flag, Bomb } from "lucide-react"

import type { Cell } from "../Minesweeper.types"

interface Props {
  cell: Cell
  row: number
  col: number
  isRevealed: boolean
  onReveal: (row: number, col: number) => void
  onToggleFlag: (row: number, col: number) => void
}

const NUMBER_COLORS: Record<number, string> = {
  1: "text-[#6486b5]",
  2: "text-[#718e62]",
  3: "text-[#c36c5e]",
  4: "text-[#78699d]",
  5: "text-[#a76d4c]",
  6: "text-[#659b9a]",
  7: "text-[#454d41]",
  8: "text-[#92978d]",
}

export function Cell({ cell, row, col, onReveal, onToggleFlag }: Props) {
  function handleContextMenu(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    onToggleFlag(row, col)
  }

  return (
    <button
      type="button"
      onClick={() => onReveal(row, col)}
      onContextMenu={handleContextMenu}
      aria-label={
        cell.isRevealed
          ? cell.isMine
            ? "Mine"
            : cell.adjacentMines > 0
              ? `${cell.adjacentMines} adjacent mines`
              : "Empty cell"
          : cell.isFlagged
            ? "Flagged cell"
            : "Hidden cell"
      }
      className={`relative flex aspect-square min-w-0 items-center justify-center transition-colors duration-100 select-none ${
        cell.isRevealed
          ? cell.isMine
            ? "bg-[#f0d9d3]"
            : "bg-[#f8f7f2]"
          : "bg-[#e5e6dc] shadow-[inset_0_-2px_0_rgba(80,90,70,0.12),inset_-2px_0_0_rgba(255,255,255,0.5)] hover:bg-[#dcdfd2] active:bg-[#d2d7c8]"
      } `}
    >
      {cell.isFlagged && !cell.isRevealed && (
        <Flag size="55%" strokeWidth={2.5} className="text-[#74896e]" />
      )}

      {cell.isRevealed && cell.isMine && (
        <Bomb size="58%" strokeWidth={2} className="text-[#bd6558]" />
      )}

      {cell.isRevealed && !cell.isMine && cell.adjacentMines > 0 && (
        <span
          className={`text-[clamp(10px,2.8vw,16px)] font-bold ${NUMBER_COLORS[cell.adjacentMines]} `}
        >
          {cell.adjacentMines}
        </span>
      )}
    </button>
  )
}
