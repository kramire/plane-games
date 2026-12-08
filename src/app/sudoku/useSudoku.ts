
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type {
  SudokuBoard,
  SudokuCellPosition,
  SudokuDifficulty,
  SudokuGameState,
  SudokuSnapshot,
} from "./Sudoku.types";

import {
  MAX_HINTS,
} from "./Sudoku.constants";

import {
  generateSudokuPuzzle,
} from "./Sudoku.generator";

import {
  findMistakes,
  isPuzzleSolved,
  getCandidates,
} from "./Sudoku.logic";

import {
  cloneBoard,
  cloneNotes,
  createEmptyBoard,
  createEmptyNotes,
  getRelatedCells,
  isGivenCell,
} from "./Sudoku.utils";

import {
  loadSudokuGame,
  saveSudokuGame,
} from "./Sudoku.storage";

/**
 * Creates an empty initial state while the saved game loads.
 */
function createInitialState(): SudokuGameState {
  return {
    puzzle: createEmptyBoard(),
    solution: createEmptyBoard(),
    board: createEmptyBoard(),
    notes: createEmptyNotes(),
    difficulty: "easy",
    selectedCell: null,
    isPencilMode: false,
    mistakes: [],
    hintsUsed: 0,
    status: "playing",
    canUndo: false,
    previousState: null,
  };
}

/**
 * Creates a new Sudoku game.
 */
function createNewGame(
  difficulty: SudokuDifficulty
): SudokuGameState {
  const { puzzle, solution } = generateSudokuPuzzle(difficulty);

  return {
    puzzle,
    solution,
    board: cloneBoard(puzzle),
    notes: createEmptyNotes(),
    difficulty,
    selectedCell: null,
    isPencilMode: false,
    mistakes: [],
    hintsUsed: 0,
    status: "playing",
    canUndo: false,
    previousState: null,
  };
}

/**
 * Restores a saved game.
 */
function restoreGame(
  saved: NonNullable<ReturnType<typeof loadSudokuGame>>
): SudokuGameState {
  return {
    ...saved,
    puzzle: cloneBoard(saved.puzzle),
    solution: cloneBoard(saved.solution),
    board: cloneBoard(saved.board),
    notes: cloneNotes(saved.notes),
    selectedCell: null,
    isPencilMode: false,
    canUndo: false,
    previousState: null,
  };
}

/**
 * Creates an undo snapshot.
 */
function createSnapshot(
  game: SudokuGameState
): SudokuSnapshot {
  return {
    board: cloneBoard(game.board),
    notes: cloneNotes(game.notes),
    mistakes: [...game.mistakes],
    hintsUsed: game.hintsUsed,
    status: game.status,
  };
}

/**
 * Removes a candidate number from related cells.
 */
function removeNotesFromRelatedCells(
  notes: SudokuGameState["notes"],
  position: SudokuCellPosition,
  value: number
) {
  const nextNotes = cloneNotes(notes);

  for (const related of getRelatedCells(position)) {
    const { row, col } = related;

    nextNotes[row][col] = nextNotes[row][col].filter(
      (note) => note !== value
    );
  }

  return nextNotes;
}

export function useSudoku() {
  const [game, setGame] = useState<SudokuGameState>(
    createInitialState
  );

  const [isReady, setIsReady] = useState(false);

  // Load saved progress after mounting.
  useEffect(() => {
    const saved = loadSudokuGame();

    if (saved) {
      // Intentional hydration update: localStorage is only
      // available on the client, after the initial render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGame(restoreGame(saved));
    }

     
    setIsReady(true);
  }, []);

  // Save whenever the game changes.
  useEffect(() => {
    if (!isReady) return;

    saveSudokuGame(game);
  }, [game, isReady]);

  /**
   * Selects a cell.
   */
  const selectCell = useCallback(
    (position: SudokuCellPosition) => {
      if (
        position.row < 0 ||
        position.row > 8 ||
        position.col < 0 ||
        position.col > 8
      ) {
        return;
      }

      setGame((current) => {
        if (current.status !== "playing") return current;

        return {
          ...current,
          selectedCell: position,
        };
      });
    },
    []
  );

  /**
   * Toggles pencil mode.
   */
  const togglePencilMode = useCallback(() => {
    setGame((current) => ({
      ...current,
      isPencilMode: !current.isPencilMode,
    }));
  }, []);

  /**
   * Enters a number or adds/removes a pencil note.
   */
  const enterNumber = useCallback((value: number) => {
    if (!Number.isInteger(value) || value < 1 || value > 9) {
      return;
    }

    setGame((current) => {
      const position = current.selectedCell;

      if (
        !position ||
        current.status !== "playing" ||
        isGivenCell(current.puzzle, position)
      ) {
        return current;
      }

      const { row, col } = position;

      // Pencil mode: toggle a note.
      if (current.isPencilMode) {
        if (current.board[row][col] !== 0) {
          return current;
        }

        const previous = createSnapshot(current);
        const nextNotes = cloneNotes(current.notes);

        const existing = nextNotes[row][col];

        nextNotes[row][col] = existing.includes(value)
          ? existing.filter((note) => note !== value)
          : [...existing, value].sort((a, b) => a - b);

        return {
          ...current,
          notes: nextNotes,
          canUndo: true,
          previousState: previous,
        };
      }

      // Normal mode: enter a number.
      if (current.board[row][col] === value) {
        return current;
      }

      const previous = createSnapshot(current);
      const nextBoard = cloneBoard(current.board);

      nextBoard[row][col] = value as SudokuBoard[number][number];

      // Remove the entered number from related pencil notes.
      const nextNotes = removeNotesFromRelatedCells(
        current.notes,
        position,
        value
      );

      // Clear notes from the newly filled cell.
      nextNotes[row][col] = [];

      const mistakes = findMistakes(
        nextBoard,
        current.puzzle,
        current.solution
      );

      const status = isPuzzleSolved(
        nextBoard,
        current.solution
      )
        ? "completed"
        : "playing";

      return {
        ...current,
        board: nextBoard,
        notes: nextNotes,
        mistakes,
        status,
        canUndo: true,
        previousState: previous,
      };
    });
  }, []);

  /**
   * Erases a number or clears pencil notes.
   */
  const eraseCell = useCallback(() => {
    setGame((current) => {
      const position = current.selectedCell;

      if (
        !position ||
        current.status !== "playing" ||
        isGivenCell(current.puzzle, position)
      ) {
        return current;
      }

      const { row, col } = position;

      if (
        current.board[row][col] === 0 &&
        current.notes[row][col].length === 0
      ) {
        return current;
      }

      const previous = createSnapshot(current);
      const nextBoard = cloneBoard(current.board);
      const nextNotes = cloneNotes(current.notes);

      nextBoard[row][col] = 0;
      nextNotes[row][col] = [];

      const mistakes = findMistakes(
        nextBoard,
        current.puzzle,
        current.solution
      );

      return {
        ...current,
        board: nextBoard,
        notes: nextNotes,
        mistakes,
        canUndo: true,
        previousState: previous,
      };
    });
  }, []);

  /**
   * Reveals the correct number in the selected cell.
   */
  const useHint = useCallback(() => {
    setGame((current) => {
      const position = current.selectedCell;

      if (
        !position ||
        current.status !== "playing" ||
        current.hintsUsed >= MAX_HINTS ||
        isGivenCell(current.puzzle, position)
      ) {
        return current;
      }

      const { row, col } = position;

      // Don't spend a hint on an already correct cell.
      if (
        current.board[row][col] === current.solution[row][col]
      ) {
        return current;
      }

      const previous = createSnapshot(current);
      const nextBoard = cloneBoard(current.board);
      const value = current.solution[row][col];

      nextBoard[row][col] = value;

      const nextNotes = removeNotesFromRelatedCells(
        current.notes,
        position,
        value
      );

      nextNotes[row][col] = [];

      const mistakes = findMistakes(
        nextBoard,
        current.puzzle,
        current.solution
      );

      const status = isPuzzleSolved(
        nextBoard,
        current.solution
      )
        ? "completed"
        : "playing";

      return {
        ...current,
        board: nextBoard,
        notes: nextNotes,
        mistakes,
        hintsUsed: current.hintsUsed + 1,
        status,
        canUndo: true,
        previousState: previous,
      };
    });
  }, []);

  /**
   * Undoes the previous game action.
   */
  const undo = useCallback(() => {
    setGame((current) => {
      if (!current.previousState) return current;

      const previous = current.previousState;

      return {
        ...current,
        board: cloneBoard(previous.board),
        notes: cloneNotes(previous.notes),
        mistakes: [...previous.mistakes],
        hintsUsed: previous.hintsUsed,
        status: previous.status,
        canUndo: false,
        previousState: null,
      };
    });
  }, []);

  /**
   * Starts a new game.
   */
  const newGame = useCallback((difficulty: SudokuDifficulty) => {
    setGame(createNewGame(difficulty));
  }, []);

  /**
   * Returns possible candidates for the selected cell.
   */
  const getSelectedCandidates = useCallback(() => {
    if (!game.selectedCell) return [];

    return getCandidates(game.board, game.selectedCell);
  }, [game.board, game.selectedCell]);

  /**
   * Returns whether a position contains an original clue.
   */
  const isGiven = useCallback(
    (position: SudokuCellPosition) =>
      isGivenCell(game.puzzle, position),
    [game.puzzle]
  );

  return {
    game,
    isReady,

    selectCell,
    togglePencilMode,
    enterNumber,
    eraseCell,
    useHint,
    undo,
    newGame,
    getSelectedCandidates,
    isGiven,
  };
}
