import type { GameDefinition } from "../App.types"
import { GameIcon, type GameIconName } from "./GameIcon"

interface Props {
  game: GameDefinition
  isDisabled?: boolean
}

export function GameCard({ game, isDisabled = false }: Props) {
  return (
    <button
      disabled={isDisabled}
      className={`group flex w-full items-center justify-between gap-2 rounded-md border border-[var(--color-border)] bg-[#f0f0e9] px-6 py-4 ${isDisabled ? "cursor-not-allowed! opacity-50" : ""}`}
    >
      <GameIcon name={game.icon as GameIconName} size={32} />
      <div className="flex flex-1 flex-col gap-0.5">
        <h3 className="text-lg font-semibold">{game.title}</h3>
        <p>{game.description}</p>
      </div>
    </button>
  )
}
