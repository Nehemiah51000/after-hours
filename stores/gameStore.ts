import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { rollDie } from '@/lib/game/dice';
import {
  advance,
  beginRoll,
  coolDown,
  createGame,
  resolveCard,
  stopGame,
  type GameState,
  type Outcome,
} from '@/lib/game/turn';
import { gameStorage } from '@/utils/storage';

interface GameActions {
  roll: () => void;
  advance: () => void;
  resolve: (outcome: Outcome) => void;
  cool: () => void;
  stop: () => void;
  newGame: () => void;
}

type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      ...createGame(),
      roll: () => set((state) => beginRoll(state, rollDie())),
      advance: () => set((state) => advance(state)),
      resolve: (outcome) => set((state) => resolveCard(state, outcome)),
      cool: () => set((state) => coolDown(state)),
      stop: () => set((state) => stopGame(state)),
      newGame: () => set(createGame()),
    }),
    {
      name: 'after-hours:game',
      // Bump this when the shape of GameState changes.
      version: 2,
      // Older saves can't be resumed, so they start fresh.
      migrate: () => createGame() as GameStore,
      storage: createJSONStorage(() => gameStorage),
      // Loaded after mount so server and client render the same first frame.
      skipHydration: true,
    },
  ),
);
