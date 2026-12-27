import { HEAT_LEVELS, ROLLS_PER_HEAT_LEVEL } from './constants';
import type { HeatLevel } from './types';

export interface HeatState {
  heat: HeatLevel;
  /** Rolls since the heat last changed. */
  heatRolls: number;
}

/** Keeps a level between Flirty and the couple's agreed limit. */
export function clampHeat(level: number, cap: HeatLevel): HeatLevel {
  return HEAT_LEVELS[Math.min(Math.max(level, 1), cap) - 1];
}

/** Counts a roll and raises the heat when enough have built up. */
export function heatAfterRoll(
  { heat, heatRolls }: HeatState,
  cap: HeatLevel,
): HeatState {
  const count = heatRolls + 1;
  if (count < ROLLS_PER_HEAT_LEVEL) return { heat, heatRolls: count };

  return { heat: clampHeat(heat + 1, cap), heatRolls: 0 };
}
