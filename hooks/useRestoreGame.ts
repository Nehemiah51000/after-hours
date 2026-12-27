import { useEffect } from 'react';
import { useGameStore } from '@/stores/gameStore';

/** Loads the saved game once the app is running in the browser. */
export function useRestoreGame(): void {
  useEffect(() => {
    void useGameStore.persist.rehydrate();
  }, []);
}
