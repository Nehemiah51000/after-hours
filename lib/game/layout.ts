/** Maps a board index onto the edge of a square grid. */

export const GRID_SIZE = 7;
const SIDE = GRID_SIZE - 1;

export interface Cell {
  row: number;
  column: number;
}

/** 1-based grid cell, running clockwise from the bottom-left corner. */
export function cellFor(index: number): Cell {
  const side = Math.floor(index / SIDE);
  const step = index % SIDE;

  switch (side) {
    case 0:
      return { row: GRID_SIZE - step, column: 1 };
    case 1:
      return { row: 1, column: 1 + step };
    case 2:
      return { row: 1 + step, column: GRID_SIZE };
    default:
      return { row: GRID_SIZE, column: GRID_SIZE - step };
  }
}
