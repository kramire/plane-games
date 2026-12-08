import type { GameDefinition } from "../App.types";
import { GameIcon, type GameIconName } from "./GameIcon";

interface Props {
  game: GameDefinition;
  isDisabled?: boolean;
}

export function GameCard({
  game,
  isDisabled = false
}: Props) {
  return (
    <button
      disabled={isDisabled}
      className={`group w-full rounded-md
        border border-[var(--color-border)]
       bg-[#f0f0e9] px-6 py-4 flex items-center gap-2 justify-between ${isDisabled ? "opacity-50 cursor-not-allowed!" : ""}`}
    >
      <GameIcon name={game.icon as GameIconName} size={32} />
      <div className="flex flex-col gap-0.5 flex-1">
        <h3 className="font-semibold text-lg">{game.title}</h3>
        <p>{game.description}</p>
      </div>
    </button>
  );
}