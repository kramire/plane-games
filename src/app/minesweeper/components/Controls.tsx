"use client"

import { Flag, RotateCcw, Undo2 } from "lucide-react"

import type { Difficulty } from "../Minesweeper.types"

import { GameButton } from "../../components/GameButton"

interface Props {
  difficulty: Difficulty
  flagMode: boolean
  canUndo: boolean
  isReady: boolean
  onDifficultyChange: (difficulty: Difficulty) => void
  onFlagModeChange: (enabled: boolean) => void
  onUndo: () => void
  onRestart: () => void
}

const DIFFICULTIES: Array<{
  value: Difficulty
  label: string
}> = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
]

export function Controls({
  difficulty,
  flagMode,
  canUndo,
  isReady,
  onDifficultyChange,
  onFlagModeChange,
  onUndo,
  onRestart,
}: Props) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {DIFFICULTIES.map((item) => (
          <button
            key={item.value}
            type="button"
            disabled={!isReady}
            onClick={() => onDifficultyChange(item.value)}
            className={`min-h-10 rounded-xl text-sm font-semibold transition-colors disabled:opacity-40 ${
              difficulty === item.value
                ? "bg-[#74896e] text-white"
                : "bg-[#eeefe8] text-[#5d6758] hover:bg-[#e4e7de]"
            } `}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <GameButton
          onClick={() => onFlagModeChange(!flagMode)}
          variant={flagMode ? "primary" : "secondary"}
          className="flex-1"
          disabled={!isReady}
        >
          <Flag size={17} />
          {flagMode ? "Flag mode on" : "Flag mode"}
        </GameButton>

        <GameButton onClick={onUndo} disabled={!canUndo || !isReady}>
          <Undo2 size={17} />
          Undo
        </GameButton>

        <GameButton onClick={onRestart} disabled={!isReady}>
          <RotateCcw size={17} />
        </GameButton>
      </div>
    </div>
  )
}
