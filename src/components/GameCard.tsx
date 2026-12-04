import type { GameDefinition } from "../app/App.types";
import { GameIcon, type GameIconName } from "./GameIcon";

interface Props {
  game: GameDefinition;
}

export function GameCard({
  game,
}: Props) {
  return (
    <button
      className="group w-full rounded-[18px]
        border border-[var(--color-border)]
        bg-[var(--color-surface)] p-4"
    >
      <GameIcon name={game.icon as GameIconName} size={24} />
      <h3>{game.title}</h3>
      <p>{game.description}</p>
    </button>
  );
}