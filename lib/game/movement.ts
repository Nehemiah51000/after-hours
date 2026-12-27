import { BOARD } from '@/data/board';
import type { DieFace } from './types';

export interface Move {
  /** Every tile stepped on, in order, for the hop-by-hop animation. */
  path: number[];
  destination: number;
  passedStart: boolean;
}

/** Works out the route from a tile for a given roll. */
export function planMove(from: number, roll: DieFace): Move {
  const path = Array.from(
    { length: roll },
    (_, step) => (from + step + 1) % BOARD.length,
  );

  return {
    path,
    destination: path[path.length - 1],
    passedStart: from + roll >= BOARD.length,
  };
}

/** Index of the tile where "get tied" sends a player. */
export const TIED_INDEX = BOARD.findIndex((tile) => tile.kind === 'tied');
