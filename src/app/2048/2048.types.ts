
export type Direction = "up" | "down" | "left" | "right";

export type Board = Array<Array<number>>;

export type GameSnapshot = {
  board: Board;
  score: number;
  hasWon: boolean;
  keepPlaying: boolean;
};

export type GameState = GameSnapshot & {
  bestScore: number;
  isGameOver: boolean;
  canUndo: boolean;
  previousState: GameSnapshot | null;
};

export type SavedGame = {
  version: 1;
  board: Board;
  score: number;
  bestScore: number;
  hasWon: boolean;
  keepPlaying: boolean;
  isGameOver: boolean;
};
