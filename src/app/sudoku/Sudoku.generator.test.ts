
import assert from "node:assert/strict";

import {
  generateSudokuPuzzle,
  countSolutions,
} from "./Sudoku.generator";

import {
  isBoardValid,
  isPuzzleSolved,
} from "./Sudoku.logic";

import { GRID_SIZE, EMPTY_CELL } from "./Sudoku.constants";

const difficulties = ["easy", "medium", "hard"] as const;

for (const difficulty of difficulties) {
  console.log(`Testing ${difficulty} Sudoku...`);

  const { puzzle, solution } = generateSudokuPuzzle(difficulty);

  // Check board dimensions.
  assert.equal(puzzle.length, GRID_SIZE);
  assert.equal(solution.length, GRID_SIZE);

  // Check that the solution is valid.
  assert.equal(isBoardValid(solution), true);

  // Check that the puzzle has exactly one solution.
  assert.equal(countSolutions(puzzle, 2), 1);

  // Check that all original clues match the solution.
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (puzzle[row][col] !== EMPTY_CELL) {
        assert.equal(
          puzzle[row][col],
          solution[row][col]
        );
      }
    }
  }

  // Check that the solution solves the puzzle.
  assert.equal(isPuzzleSolved(solution, solution), true);

  console.log(`${difficulty}: passed`);
}

console.log("All Sudoku generator tests passed!");
