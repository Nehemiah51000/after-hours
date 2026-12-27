import type { DieFace } from './types';

const FACES: readonly DieFace[] = [1, 2, 3, 4, 5, 6];

/** Rolls one die. `random` can be replaced to get predictable results. */
export function rollDie(random: () => number = Math.random): DieFace {
  return FACES[Math.floor(random() * FACES.length)];
}
