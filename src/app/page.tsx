
import { games } from "./App.constants";
import { GameCard } from "./components/GameCard";
import {
  Wifi,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="game-page">
      <header className="flex items-center justify-between">
        <h1 className="mt-1 text-[28px] font-semibold tracking-tight">
          Plane Games
        </h1>
      </header>
      {/* Offline status */}
      <div className="mt-6 flex items-center gap-2
        rounded-full bg-[var(--color-surface-secondary)]
        px-3 py-2 w-fit">
        <Wifi size={15}
          className="text-[var(--color-primary)]" />
        <span className="text-xs font-medium">
          Ready for offline play
        </span>
      </div>

      {/* Games */}
      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Your games
          </h2>
          <span className="text-sm
            text-[var(--color-text-muted)]">
            {games.length} games
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {games.map((game) => game.isLive ? (
            <Link key={game.id} href={`/${game.id}`}>
              <GameCard game={game} />
            </Link>
          ) : <GameCard key={game.id} game={game} isDisabled />)}
        </div>
      </section>
    </main>
  );
}
