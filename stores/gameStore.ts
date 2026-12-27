import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { rollDie } from '@/lib/game/dice';
import type { GameSettings } from '@/lib/game/settings';
import {
  advance,
  beginRoll,
  coolDown,
  createGame,
  pauseGame,
  resolveCard,
  resumeGame,
  setHeat,
  stopGame,
  buyPower,
  takeCharge,
  sealWish,
  type GameState,
  type Outcome,
} from '@/lib/game/turn';
import { gameStorage } from '@/utils/storage';
import type { CardPower } from '@/lib/game/types';

interface GameActions {
  start: (settings: GameSettings) => void;
  roll: () => void;
  advance: () => void;
  resolve: (outcome: Outcome) => void;
  setHeat: (level: number) => void;
  cool: () => void;
  stop: () => void;
  pause: () => void;
  resume: (settings: GameSettings) => void;
  newGame: () => void;
  buyPower: (power: CardPower) => void;
  takeCharge: () => void;
  sealWish: (wish: string) => void;
}

type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      ...createGame(),
      sealWish: (wish) => set((state) => sealWish(state, wish)),
      buyPower: (power) => set((state) => buyPower(state, power)),
      takeCharge: () => set((state) => takeCharge(state)),
      start: (settings) => set({ ...createGame(settings), started: true }),
      roll: () => set((state) => beginRoll(state, rollDie())),
      advance: () => set((state) => advance(state)),
      resolve: (outcome) => set((state) => resolveCard(state, outcome)),
      setHeat: (level) => set((state) => setHeat(state, level)),
      cool: () => set((state) => coolDown(state)),
      stop: () => set((state) => stopGame(state)),
      pause: () => set((state) => pauseGame(state)),
      resume: (settings) => set((state) => resumeGame(state, settings)),
      newGame: () => set(createGame()),
    }),
    {
      name: 'after-hours:game',
      // Bump this when the shape of GameState changes.
      version: 6,
      // Older saves can't be resumed, so they start fresh.
      migrate: () => createGame() as GameStore,
      storage: createJSONStorage(() => gameStorage),
      // Loaded after mount so server and client render the same first frame.
      skipHydration: true,
    },
  ),
);
