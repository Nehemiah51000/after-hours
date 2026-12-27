import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { gameStorage } from '@/utils/storage';

interface SoundStore {
  muted: boolean;
  toggle: () => void;
}

export const useSoundStore = create<SoundStore>()(
  persist(
    (set) => ({
      muted: false,
      toggle: () => set(({ muted }) => ({ muted: !muted })),
    }),
    {
      name: 'after-hours:sound',
      version: 1,
      storage: createJSONStorage(() => gameStorage),
      skipHydration: true,
    },
  ),
);
