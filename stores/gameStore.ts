import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { rollDie } from '@/lib/game/dice';
import {
  advance,
  beginRoll,
  createGame,
  passTurn,
  type GameState,
} from '@/lib/game/turn';
import { gameStorage } from '@/utils/storage';

interface GameActions {
  roll: () => void;
  advance: () => void;
  endTurn: () => void;
  newGame: () => void;
}

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set) => ({
      ...createGame(),
      roll: () => set((state) => beginRoll(state, rollDie())),
      advance: () => set((state) => advance(state)),
      endTurn: () => set((state) => passTurn(state)),
      newGame: () => set(createGame()),
    }),
    {
      name: 'after-hours:game',
      // Bump this when the shape of GameState changes.
      version: 1,
      storage: createJSONStorage(() => gameStorage),
      // Loaded after mount so server and client render the same first frame.
      skipHydration: true,
    },
  ),
);
