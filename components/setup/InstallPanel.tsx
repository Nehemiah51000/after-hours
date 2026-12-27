import { useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/Button';
import { useInstallStore } from '@/stores/installStore';

type Platform = 'installed' | 'ios' | 'other';

function getPlatform(): Platform {
  if (window.matchMedia('(display-mode: standalone)').matches)
    return 'installed';
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'ios' : 'other';
}

/** The platform never changes while the app is open. */
const subscribe = () => () => {};

/** Offers installation in whichever way the phone supports. */
export function InstallPanel() {
  const platform = useSyncExternalStore(
    subscribe,
    getPlatform,
    () => 'other' as const,
  );
  const { promptEvent, setPromptEvent } = useInstallStore();

  if (platform === 'installed') return null;

  if (promptEvent) {
    const install = async () => {
      await promptEvent.prompt();
      // Each event can only be used once.
      setPromptEvent(null);
    };

    return (
      <Button variant='outline' onClick={install}>
        Install the app
      </Button>
    );
  }

  return platform === 'ios' ? (
    <p className='text-center text-sm text-mute'>
      To install: tap Share, then Add to Home Screen.
    </p>
  ) : null;
}
