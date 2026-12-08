
import type { ReactNode } from "react";
import { GameButton } from "./GameButton";

interface Props {
  title: string;
  description?: string;
  primaryLabel: string;
  onPrimary: () => void;
  onSecondary?: () => void;
  secondaryLabel?: string;
  icon?: ReactNode;
};

export function GameOverlay({
  title,
  description,
  primaryLabel,
  onPrimary,
  onSecondary,
  secondaryLabel = "New game",
  icon,
}: Props) {
  return (
    <div className="absolute inset-0 z-10 grid place-items-center rounded-[18px] bg-[#eeeeE1]/85 p-5 backdrop-blur-sm">
      <div className="flex w-full max-w-[260px] flex-col items-center gap-3 rounded-[18px] bg-[#fafaf5] p-6 text-center shadow-xl">
        {icon}

        <h2 className="text-2xl font-bold text-[#454d41]">
          {title}
        </h2>

        {description && <p className="text-[13px] text-[#858b7e]">
          {description}
        </p>
        }
        <GameButton
          variant="primary"
          onClick={onPrimary}
          className="w-full"
        >
          {primaryLabel}
        </GameButton>

        {onSecondary && (
          <GameButton
            onClick={onSecondary}
            className="w-full"
          >
            {secondaryLabel}
          </GameButton>
        )}
      </div>
    </div>
  );
}
