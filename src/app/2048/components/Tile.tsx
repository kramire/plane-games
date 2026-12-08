
import { TILE_COLORS } from "../2048.constants";

interface Props {
  value: number;
  isReady: boolean;
};

export function Tile({ value, isReady }: Props) {
  if (!value || !isReady) {
    return <div className="rounded-lg bg-[#eeeeE1]/50" />;
  }
  return (
    <div
      className={`
      flex
      min-h-0
      min-w-0
      items-center
      justify-center
      rounded-lg
      text-[clamp(18px,5vw,34px)]
      font-bold
      tracking-tight
      animate-[tile-appear_130ms_ease-out]
      ${TILE_COLORS[value] ?? "bg-[#647d60] text-white"}
    `}
    >
      {value}
    </div>
  );
}

//<div className="min-h-0 min-w-0 rounded-lg bg-[#eeeeE1]/50" />
