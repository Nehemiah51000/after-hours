import { Brand } from '@/components/ui/Brand';
import { Button } from '@/components/ui/Button';
import { useGameStore } from '@/stores/gameStore';
import { WishForm } from './WishForm';

/** Collects both wishes before the first roll. */
export function WishScreen() {
  const { players, wishStep, sealWish, pause } = useGameStore();
  if (wishStep === null) return null;

  return (
    <main className='flex flex-1 flex-col justify-center gap-6'>
      <Brand />
      {/* The key gives each player a fresh, closed form. */}
      <WishForm
        key={wishStep}
        name={players[wishStep].name}
        onSeal={sealWish}
      />
      <Button variant='link' size='sm' onClick={pause}>
        ‹ Menu
      </Button>
    </main>
  );
}
