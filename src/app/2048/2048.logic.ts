
import type {
  Board,
  Direction,
  GameState,
} from "./2048.types";

import {
  addRandomTile,
  boardsAreEqual,
  cloneBoard,
  createInitialBoard,
} from "./2048.utils";

// Move a single row to the left.
// Equal adjacent values merge exactly once.

function moveRowLeft(row: number[]) {
  const filtered = row.filter((value) => value !== 0);

  const result: number[] = [];
  let scoreGained = 0;

  for (let i = 0; i < filtered.length; i++) {
    if (filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2;

      result.push(merged);
      scoreGained += merged;

      i++;
    } else {
      result.push(filtered[i]);
    }
  }

  while (result.length < 4) {
    result.push(0);
  }

  return {
    row: result,
    scoreGained,
  };
}

function rotateBoard(board: Board): Board {
  return board[0].map((_, colIndex) =>
    board.map((row) => row[colIndex]).reverse()
  );
}

function rotateBoardRight(board: Board): Board {
  return rotateBoard(rotateBoard(rotateBoard(board)));
}

function moveBoard(board: Board, direction: Direction) {
  let workingBoard = cloneBoard(board);

  if (direction === "right") {
    workingBoard = rotateBoard(workingBoard);
    workingBoard = rotateBoard(workingBoard);
  }

  if (direction === "up") {
    workingBoard = rotateBoardRight(workingBoard);
  }

  if (direction === "down") {
    workingBoard = rotateBoard(workingBoard);
  }

  let scoreGained = 0;

  const movedBoard = workingBoard.map((row) => {
    const result = moveRowLeft(row);

    scoreGained += result.scoreGained;

    return result.row;
  });

  if (direction === "right") {
    return {
      board: rotateBoard(rotateBoard(movedBoard)),
      scoreGained,
    };
  }

  if (direction === "up") {
    return {
      board: rotateBoard(movedBoard),
      scoreGained,
    };
  }

  if (direction === "down") {
    return {
      board: rotateBoardRight(movedBoard),
      scoreGained,
    };
  }

  return {
    board: movedBoard,
    scoreGained,
  };
}

export function hasWon(board: Board): boolean {
  return board.some((row) =>
    row.some((value) => value >= 2048)
  );
}

export function isGameOver(board: Board): boolean {
  if (board.some((row) => row.includes(0))) {
    return false;
  }

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const current = board[row][col];

      if (col < 3 && current === board[row][col + 1]) {
        return false;
      }

      if (row < 3 && current === board[row + 1][col]) {
        return false;
      }
    }
  }

  return true;
}


export function createGame(
  bestScore = 0
): GameState {
  return {
    board: createInitialBoard(),
    score: 0,
    bestScore,
    hasWon: false,
    keepPlaying: false,
    isGameOver: false,
    canUndo: false,
    previousState: null,
  };
}

export function move(
  state: GameState,
  direction: Direction
): GameState {
  if (state.isGameOver) return state;

  if (state.hasWon && !state.keepPlaying) {
    return state;
  }

  const result = moveBoard(state.board, direction);

  if (boardsAreEqual(state.board, result.board)) {
    return state;
  }

  const nextBoard = addRandomTile(result.board);
  const nextScore = state.score + result.scoreGained;

  const snapshot = {
    board: cloneBoard(state.board),
    score: state.score,
    hasWon: state.hasWon,
    keepPlaying: state.keepPlaying,
  };

  return {
    board: nextBoard,
    score: nextScore,
    bestScore: Math.max(state.bestScore, nextScore),
    hasWon: hasWon(nextBoard),
    keepPlaying: state.keepPlaying,
    isGameOver: isGameOver(nextBoard),
    canUndo: true,
    previousState: snapshot,
  };
}

export function undo(
  state: GameState
): GameState {
  if (!state.previousState) return state;

  const previous = state.previousState;

  return {
    ...state,
    board: cloneBoard(previous.board),
    score: previous.score,
    hasWon: previous.hasWon,
    keepPlaying: previous.keepPlaying,
    isGameOver: isGameOver(previous.board),
    canUndo: false,
    previousState: null,
  };
}

export function continueAfterWin(
  state: GameState
): GameState {
  if (!state.hasWon) return state;

  return {
    ...state,
    keepPlaying: true,
  };
}

export function restartGame(
  state: GameState
): GameState {
  return createGame(state.bestScore);
}
