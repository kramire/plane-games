
import type { GameDefinition } from "./App.types";

export const games: Array<GameDefinition> = [
  {
    id: "solitaire",
    title: "Solitaire",
    description: "A classic card game",
    category: "Cards",
    icon: "Layers",
    accent: "#E8EDE7",
  },
  {
    id: "hangman",
    title: "Hangman",
    description: "Find the hidden word",
    category: "Words",
    icon: "Type",
    accent: "#F1E9E5",
  },
  {
    id: "2048",
    title: "2048",
    description: "Merge numbers together",
    category: "Puzzle",
    icon: "Grid2X2",
    accent: "#F3EDDF",
  },
  {
    id: "sudoku",
    title: "Sudoku",
    description: "Exercise your brain",
    category: "Numbers",
    icon: "Hash",
    accent: "#E7EDF2",
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    description: "Avoid the hidden mines",
    category: "Puzzle",
    icon: "Bomb",
    accent: "#EEEAF5",
  },
  {
    id: "snake",
    title: "Snake",
    description: "Eat, grow and survive",
    category: "Arcade",
    icon: "Worm",
    accent: "#E8EFE7",
  },
];
