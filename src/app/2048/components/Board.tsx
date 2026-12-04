
import type { Board as BoardType } from "../2048.types";
import { Tile } from "./Tile";

interface Props {
  board: BoardType;
  onTouchStart: (event: React.TouchEvent<HTMLDivElement>) => void;
  onTouchEnd: (event: React.TouchEvent<HTMLDivElement>) => void;
  children?: React.ReactNode;
};

export function Board({
  board,
  onTouchStart,
  onTouchEnd,
  children,
}: Props) {
  return (
    <div
      className="
  relative
  grid
  aspect-square
  w-full
  grid-cols-4
  grid-rows-4
  gap-2
  rounded-[18px]
  bg-[#b9b9a8]
  p-2.5
  touch-none
  select-none
"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {board.flatMap((row, rowIndex) =>
        row.map((value, colIndex) => (
          <Tile
            key={`${rowIndex}-${colIndex}`}
            value={value}
          />
        ))
      )}
      {children}
    </div>
  );
}
