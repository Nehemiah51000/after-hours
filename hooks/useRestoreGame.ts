import { useEffect, useState } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';

/** Loads saved data in the browser. Returns true once it's ready. */
export function useRestoreGame(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void Promise.all([
      useGameStore.persist.rehydrate(),
      useSettingsStore.persist.rehydrate(),
    ]).then(() => setReady(true));
  }, []);

  return ready;
}
