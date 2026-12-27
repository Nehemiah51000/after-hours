import { useSoundStore } from '@/stores/soundStore';
import { Button } from './Button';

/** Drop this anywhere a mute control is needed. */
export function SoundToggle() {
  const { muted, toggle } = useSoundStore();

  return (
    <Button variant='link' size='inline' onClick={toggle}>
      {muted ? '🔇 Sound off' : '🔊 Sound on'}
    </Button>
  );
}
