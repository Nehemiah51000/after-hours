/** Every tunable number in the game lives here. */

import type { HeatLevel } from './types';

export const HEAT_LEVELS: readonly HeatLevel[] = [1, 2, 3, 4];

export const HEAT_NAMES: Record<HeatLevel, string> = {
  1: 'Flirty',
  2: 'Heated',
  3: 'Steamy',
  4: 'No shame',
};

/** The heat rises one level after this many rolls (both players combined). */
export const ROLLS_PER_HEAT_LEVEL = 6;

/** Hearts needed to win. */
export const HEART_GOALS = [12, 20, 30] as const;
export const DEFAULT_HEART_GOAL = 20;

export const PASS_START_HEARTS = 1;
export const DUEL_HEARTS = 2;

/** Bonus hearts from the partner's "make me melt" rating. */
export const MELT_BONUS = { warm: 0, hot: 1, onFire: 2 } as const;

export const ROOM_CLAIM_COST = 4;
export const ROOM_UPGRADE_COST = 3;
/** 1 claimed, 2 candles, 3 silk. */
export const ROOM_MAX_LEVEL = 3;

export const SHOP_COSTS = {
  doubleIt: 2,
  yourTurn: 3,
  inCharge: 5,
} as const;
