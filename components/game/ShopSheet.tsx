import { Button } from '@/components/ui/Button';
import { HoldButton } from '@/components/ui/HoldButton';
import { Panel } from '@/components/ui/Panel';
import { Sheet } from '@/components/ui/Sheet';
import { POWER_INFO } from '@/data/powers';
import { SHOP_COSTS } from '@/lib/game/constants';
import type { Player } from '@/lib/game/turn';
import type { Power } from '@/lib/game/types';

const POWERS: readonly Power[] = ['doubleIt', 'yourTurn', 'inCharge'];

interface ShopSheetProps {
  open: boolean;
  player: Player;
  /** False while a turn is already under way. */
  ready: boolean;
  onTakeCharge: () => void;
  onClose: () => void;
}

export function ShopSheet({
  open,
  player,
  ready,
  onTakeCharge,
  onClose,
}: ShopSheetProps) {
  const cost = SHOP_COSTS.inCharge;

  return (
    <Sheet open={open} labelledBy='shop-title'>
      <h2 id='shop-title' className='text-center font-display text-2xl'>
        Temptation shop
      </h2>
      <p className='text-center text-sm text-mute'>
        {player.name}, you have {player.hearts} ♥
      </p>

      {POWERS.map((power) => (
        <Panel key={power} tone='inset' className='p-3'>
          <p className='flex justify-between font-semibold'>
            <span>{POWER_INFO[power].label}</span>
            <span>{SHOP_COSTS[power]} ♥</span>
          </p>
          <p className='text-sm text-mute'>{POWER_INFO[power].description}</p>
        </Panel>
      ))}

      <HoldButton
        label={`Hold to take charge (${cost} ♥)`}
        disabled={!ready || player.hearts < cost}
        onComplete={() => {
          onTakeCharge();
          onClose();
        }}
      />
      <Button variant='link' size='sm' onClick={onClose}>
        Close
      </Button>
    </Sheet>
  );
}
