import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { DEFAULT_SETTINGS, type GameSettings } from '@/lib/game/settings';
import type { CardTag } from '@/lib/game/types';
import { gameStorage } from '@/utils/storage';

interface SettingsActions {
  update: (changes: Partial<GameSettings>) => void;
  toggleTag: (tag: CardTag) => void;
}

/** Remembers lobby choices between games. */
export const useSettingsStore = create<GameSettings & SettingsActions>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      update: (changes) => set(changes),
      toggleTag: (tag) =>
        set(({ excluded }) => ({
          excluded: excluded.includes(tag)
            ? excluded.filter((item) => item !== tag)
            : [...excluded, tag],
        })),
    }),
    {
      name: 'after-hours:settings',
      version: 1,
      storage: createJSONStorage(() => gameStorage),
      skipHydration: true,
    },
  ),
);
