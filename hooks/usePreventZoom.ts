import { useEffect } from 'react';

/** iOS Safari can ignore the viewport setting, so block its pinch gesture. */
export function usePreventZoom(): void {
  useEffect(() => {
    const block = (event: Event) => event.preventDefault();

    document.addEventListener('gesturestart', block, { passive: false });
    return () => document.removeEventListener('gesturestart', block);
  }, []);
}
