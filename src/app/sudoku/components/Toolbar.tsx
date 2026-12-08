
"use client";

import {
  Pencil,
  Eraser,
  Lightbulb,
  Undo2,
} from "lucide-react";

interface Props {
  isPencilMode: boolean;
  canUndo: boolean;
  hintsUsed: number;
  maxHints: number;
  onTogglePencil: () => void;
  onErase: () => void;
  onHint: () => void;
  onUndo: () => void;
}

export function Toolbar({
  isPencilMode,
  canUndo,
  hintsUsed,
  maxHints,
  onTogglePencil,
  onErase,
  onHint,
  onUndo,
}: Props) {
  const actions = [
    {
      label: "Notes",
      icon: Pencil,
      onClick: onTogglePencil,
      active: isPencilMode,
      disabled: false,
    },
    {
      label: "Erase",
      icon: Eraser,
      onClick: onErase,
      active: false,
      disabled: false,
    },
    {
      label: "Undo",
      icon: Undo2,
      onClick: onUndo,
      active: false,
      disabled: !canUndo,
    },
    {
      label: `Hint ${maxHints - hintsUsed}`,
      icon: Lightbulb,
      onClick: onHint,
      active: false,
      disabled: hintsUsed >= maxHints,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 w-full">
      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <button
            key={action.label}
            type="button"
            disabled={action.disabled}
            onClick={action.onClick}
            className={`
              flex min-h-[64px] flex-col items-center justify-center
              gap-1.5 rounded-lg
              text-xs font-semibold
              transition-colors
              disabled:opacity-35
              ${action.active
                ? "bg-[#74896e] text-white"
                : "bg-[#eeefe8] text-[#64705f] hover:bg-[#e2e8dc]"
              }
            `}
          >
            <Icon size={19} strokeWidth={1.8} />
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
