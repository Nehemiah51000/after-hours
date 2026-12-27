import { HEAT_LEVELS, ROLLS_PER_HEAT_LEVEL } from './constants';
import type { HeatLevel } from './types';

/** Current heat: rises with the number of rolls but never passes the cap. */
export function heatFor(rolls: number, cap: HeatLevel): HeatLevel {
  const earned = Math.floor(rolls / ROLLS_PER_HEAT_LEVEL);
  return HEAT_LEVELS[Math.min(earned, cap - 1)];
}

/** The new cap after "cool it down": one level lower, never below Flirty. */
export function cooledCap(current: HeatLevel): HeatLevel {
  return HEAT_LEVELS[Math.max(current - 2, 0)];
}
