import { GameIconName } from "./components/GameIcon";

export type GameId =
  | "solitaire"
  | "hangman"
  | "2048"
  | "sudoku"
  | "minesweeper"
  | "snake";

export interface GameDefinition {
  id: GameId;
  title: string;
  description: string;
  category: string;
  icon: GameIconName;
  accent: string;
  isLive: boolean;
}
