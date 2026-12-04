
import { games } from "./App.constants";
import { GameCard } from "../components/GameCard";
import {
  Settings,
  Wifi,
  Clock3,
  Gamepad2,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-[600px] px-5 pb-28 pt-8">
      <header className="flex items-center justify-between">
        <h1 className="mt-1 text-[28px] font-semibold tracking-tight">
          Pocket Arcade
        </h1>
        <button
          aria-label="Settings"
          className="rounded-full border
            border-[var(--color-border)]
            bg-[var(--color-surface)] p-3"
        >
          <Settings size={20} />
        </button>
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

      {/* Continue playing */}
      <section className="mt-9">
        <div className="mb-4 flex items-center gap-2">
          <Clock3 size={17} />
          <h2 className="font-semibold">Pick up where you left off</h2>
        </div>

        <div className="rounded-[24px]
          border border-[var(--color-border)]
          bg-[var(--color-surface)] p-5
          shadow-[var(--shadow-card)]">

          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center
              justify-center rounded-2xl bg-[#E8EDE7]">
              <Gamepad2 size={30} className="text-[#536B59]" />
            </div>

            <div className="flex-1">
              <p className="font-semibold">Solitaire</p>
              <p className="mt-1 text-sm
                text-[var(--color-text-muted)]">
                Your next move is waiting.
              </p>
            </div>
          </div>
        </div>
      </section>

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

        <div className="grid grid-cols-2 gap-3">
          {games.map((game) => (
            <Link key={game.id} href={`/${game.id}`}>
              <GameCard game={game} />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
