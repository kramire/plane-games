
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  className?: string;
};

export function GameButton({
  children,
  onClick,
  variant = "secondary",
  disabled = false,
  className = "",
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex min-h-11 items-center justify-center gap-2
        rounded-xl px-5 text-[13px] font-semibold
        transition-colors duration-150
        active:scale-[0.97]
        disabled:cursor-not-allowed disabled:opacity-40
        ${variant === "primary"
          ? "bg-[#74896e] text-white hover:bg-[#647b5e]"
          : "bg-[#eeefe8] text-[#5d6758] hover:bg-[#e4e7de]"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}
