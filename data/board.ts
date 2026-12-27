/** The 24-tile board, listed clockwise from the bottom-left corner. */

import type { Tile } from '@/lib/game/types';

export const BOARD: readonly Tile[] = [
  // Left side, bottom to top
  { kind: 'start' },
  { kind: 'tease' },
  { kind: 'truth' },
  { kind: 'room', room: 'couch' },
  { kind: 'wild' },
  { kind: 'dare' },
  // Top side, left to right
  { kind: 'tied' },
  { kind: 'tease' },
  { kind: 'touch' },
  { kind: 'room', room: 'kitchen' },
  { kind: 'dare' },
  { kind: 'duel' },
  // Right side, top to bottom
  { kind: 'breather' },
  { kind: 'touch' },
  { kind: 'tease' },
  { kind: 'room', room: 'shower' },
  { kind: 'truth' },
  { kind: 'duel' },
  // Bottom side, right to left
  { kind: 'get-tied' },
  { kind: 'dare' },
  { kind: 'tease' },
  { kind: 'room', room: 'bedroom' },
  { kind: 'touch' },
  { kind: 'truth' },
];
