import { create } from 'zustand';

/** Chrome's install event, which TypeScript doesn't include. */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>;
}

interface InstallStore {
  promptEvent: InstallPromptEvent | null;
  setPromptEvent: (event: InstallPromptEvent | null) => void;
}

export const useInstallStore = create<InstallStore>((set) => ({
  promptEvent: null,
  setPromptEvent: (promptEvent) => set({ promptEvent }),
}));
