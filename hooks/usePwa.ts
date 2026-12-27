import { useEffect } from 'react';
import {
  useInstallStore,
  type InstallPromptEvent,
} from '@/stores/installStore';

/** Registers the service worker and remembers the install prompt. */
export function usePwa(): void {
  const setPromptEvent = useInstallStore((state) => state.setPromptEvent);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);

    // Production only: caching would get in the way while developing.
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js');
      void navigator.serviceWorker.ready.then(({ active }) => {
        const loaded = performance
          .getEntriesByType('resource')
          .map((entry) => entry.name)
          .filter((url) => url.startsWith(window.location.origin));
        active?.postMessage({ type: 'cache', urls: ['/', ...loaded] });
      });
    }

    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, [setPromptEvent]);
}
