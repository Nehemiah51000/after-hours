import { DEFAULT_HEART_GOAL } from './constants';
import type { CardTag, HeatLevel } from './types';

/** What a couple chooses before a game. */
export interface GameSettings {
  names: [string, string];
  cap: HeatLevel;
  goal: number;
  /** Kinds of play switched off. */
  excluded: CardTag[];
}

export const DEFAULT_SETTINGS: GameSettings = {
  names: ['', ''],
  cap: 4,
  goal: DEFAULT_HEART_GOAL,
  excluded: [],
};
