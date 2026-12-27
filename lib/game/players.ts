import type { PlayerIndex } from './types';

/** The partner of the given player. */
export function otherPlayer(player: PlayerIndex): PlayerIndex {
  return player === 0 ? 1 : 0;
}
