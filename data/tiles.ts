/** How each tile looks on the board. */

import type { RoomId, Tile } from '@/lib/game/types';

export interface TileInfo {
  icon: string;
  label: string;
}

export const TILE_INFO: Record<Exclude<Tile['kind'], 'room'>, TileInfo> = {
  start: { icon: '▶', label: 'Start' },
  tease: { icon: '♨', label: 'Tease' },
  touch: { icon: '✋', label: 'Touch' },
  dare: { icon: '♠', label: 'Dare' },
  truth: { icon: '?', label: 'Truth' },
  wild: { icon: '★', label: 'Wild' },
  tied: { icon: '⛓', label: 'Tied up' },
  breather: { icon: '🥂', label: 'Breather' },
  'get-tied': { icon: '➜', label: 'Get tied' },
  duel: { icon: '⚔️', label: 'Duel' },
};

export const ROOM_INFO: Record<RoomId, TileInfo> = {
  couch: { icon: '🛋️', label: 'Couch' },
  kitchen: { icon: '🍓', label: 'Kitchen' },
  shower: { icon: '🚿', label: 'Shower' },
  bedroom: { icon: '🛏️', label: 'Bedroom' },
};

/** The icon and label for any tile, rooms included. */
export function infoFor(tile: Tile): TileInfo {
  return tile.kind === 'room' ? ROOM_INFO[tile.room] : TILE_INFO[tile.kind];
}
