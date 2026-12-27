/**
 * The only place that touches browser storage. Swap this object to move
 * saved games somewhere else.
 */
import type { StateStorage } from 'zustand/middleware';

export const gameStorage: StateStorage = {
  getItem: (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Private mode or full storage: keep playing without saving.
    }
  },
  removeItem: (key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nothing to clean up if storage is unavailable.
    }
  },
};
