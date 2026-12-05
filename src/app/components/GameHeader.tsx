
import { Trophy } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  category?: string;
};

export function GameHeader({
  title,
  subtitle,
  category = "PUZZLE GAME",
}: Props) {
  return (
    <header className="mb-7 flex items-center justify-between">
      <div>
        <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#858b7e]">
          {category}
        </p>

        <h1 className="text-[52px] font-extrabold leading-none tracking-[-3px] text-[#454d41]">
          {title}
        </h1>

        <p className="mt-2 text-sm text-[#858b7e]">
          {subtitle}
        </p>
      </div>

      <div className="grid size-12 place-items-center rounded-[15px] bg-[#e8ede7] text-[#71836b]">
        <Trophy size={22} />
      </div>
    </header>
  );
}
