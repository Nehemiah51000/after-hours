import { Button } from '@/components/ui/Button';
import { SoundToggle } from '@/components/ui/SoundToggle';

interface GameBarProps {
  over: boolean;
  onMenu: () => void;
  onShop: () => void;
  onStop: () => void;
}

/** Slim top bar that stays out of the way. */
export function GameBar({ over, onMenu, onShop, onStop }: GameBarProps) {
  return (
    <nav className='flex justify-between'>
      <Button variant='link' size='inline' onClick={onMenu}>
        ‹ Menu
      </Button>
      <SoundToggle />

      {!over && (
        <>
          <Button variant='link' size='inline' onClick={onShop}>
            Shop
          </Button>
          <Button variant='link' size='inline' onClick={onStop}>
            Stop game
          </Button>
        </>
      )}
    </nav>
  );
}
