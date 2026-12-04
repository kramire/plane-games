
import {
  Layers,
  Type,
  Grid2X2,
  Hash,
  Bomb,
  Worm,
} from "lucide-react";

const ICON_MAPPING = {
  Layers,
  Type,
  Grid2X2,
  Hash,
  Bomb,
  Worm,
} as const;

export type GameIconName = keyof typeof ICON_MAPPING;

interface Props {
  name: GameIconName;
  size?: number;
  className?: string;
};

export function GameIcon({
  name,
  size = 24,
  className,
}: Props) {
  const Icon = ICON_MAPPING[name];
  return <Icon size={size} className={className} />;
}
