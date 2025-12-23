import { create } from 'zustand';
import type { Board, BoardMetadata, ExcalidrawElement } from '../types';
import type { AppState, BinaryFiles } from '@excalidraw/excalidraw/types/types';
import {
  getBoardsList,
  getBoard,
  saveBoard,
  deleteBoard,
  saveLastBoardId,
  getLastBoardId,
} from '../utils/storage';
import { generateId } from '../utils/helpers';

interface BoardsState {
  boards: BoardMetadata[];
  currentBoardId: string | null;
  currentBoard: Board | null;
  isLoading: boolean;
  lastSavedAt: Date | null;

  // Actions
  loadBoards: () => void;
  createBoard: (name: string) => void;
  selectBoard: (id: string) => void;
  updateCurrentBoard: (
    elements: readonly ExcalidrawElement[],
    appState: Partial<AppState>,
    files?: BinaryFiles
  ) => void;
  renameBoard: (id: string, name: string) => void;
  duplicateBoard: (id: string) => void;
  removeBoard: (id: string) => void;
  importBoard: (board: Board) => void;
  importBoards: (boards: Board[]) => void;
}

export const useBoardsStore = create<BoardsState>((set, get) => ({
  boards: [],
  currentBoardId: null,
  currentBoard: null,
  isLoading: true,
  lastSavedAt: null,

  loadBoards: () => {
    set({ isLoading: true });
    const boards = getBoardsList();
    set({ boards });

    // Load last used board or create new one
    if (boards.length > 0) {
      const lastBoardId = getLastBoardId();
      const boardId =
        lastBoardId && boards.find((b) => b.id === lastBoardId)
          ? lastBoardId
          : boards[0].id;
      get().selectBoard(boardId);
    } else {
      get().createBoard('Untitled Board');
    }

    set({ isLoading: false });
  },

  createBoard: (name: string) => {
    const newBoard: Board = {
      id: generateId(),
      name,
      elements: [],
      appState: {
        viewBackgroundColor: '#ffffff',
        currentItemFontFamily: 1,
      },
      files: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveBoard(newBoard);
    const boards = getBoardsList();
    set({ boards, currentBoardId: newBoard.id, currentBoard: newBoard });
    saveLastBoardId(newBoard.id);
  },

  selectBoard: (id: string) => {
    const board = getBoard(id);
    if (board) {
      set({ currentBoardId: id, currentBoard: board });
      saveLastBoardId(id);
    }
  },

  updateCurrentBoard: (elements, appState, files) => {
    const { currentBoard } = get();
    if (!currentBoard) return;

    const updatedBoard: Board = {
      ...currentBoard,
      elements,
      appState,
      files,
      updatedAt: new Date().toISOString(),
    };

    saveBoard(updatedBoard);
    set({ currentBoard: updatedBoard, lastSavedAt: new Date() });

    // Update metadata in the list
    const boards = getBoardsList();
    set({ boards });
  },

  renameBoard: (id: string, name: string) => {
    const board = getBoard(id);
    if (board) {
      board.name = name;
      board.updatedAt = new Date().toISOString();
      saveBoard(board);

      const boards = getBoardsList();
      set({
        boards,
        currentBoard: get().currentBoardId === id ? board : get().currentBoard,
      });
    }
  },

  duplicateBoard: (id: string) => {
    const board = getBoard(id);
    if (board) {
      const newBoard: Board = {
        ...board,
        id: generateId(),
        name: `${board.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveBoard(newBoard);
      const boards = getBoardsList();
      set({ boards });
    }
  },

  removeBoard: (id: string) => {
    deleteBoard(id);
    const boards = getBoardsList();

    if (get().currentBoardId === id) {
      if (boards.length > 0) {
        get().selectBoard(boards[0].id);
      } else {
        get().createBoard('Untitled Board');
      }
    }

    set({ boards });
  },

  importBoard: (board: Board) => {
    saveBoard(board);
    const boards = getBoardsList();
    set({ boards, currentBoardId: board.id, currentBoard: board });
    saveLastBoardId(board.id);
  },

  importBoards: (boardsToImport: Board[]) => {
    boardsToImport.forEach((board) => saveBoard(board));
    const boards = getBoardsList();
    set({ boards });

    // Select the first imported board
    if (boardsToImport.length > 0) {
      get().selectBoard(boardsToImport[0].id);
    }
  },
}));
