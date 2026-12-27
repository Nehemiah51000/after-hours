import { Button } from '@/components/ui/Button';
import { POWER_INFO } from '@/data/powers';
import { SHOP_COSTS } from '@/lib/game/constants';
import { canUse, payerOf } from '@/lib/game/shop';
import type { Player } from '@/lib/game/turn';
import type { ActiveCard, CardPower, PlayerIndex } from '@/lib/game/types';

const CARD_POWERS: readonly CardPower[] = ['doubleIt', 'yourTurn'];

interface PowerActionsProps {
  card: ActiveCard;
  players: [Player, Player];
  turn: PlayerIndex;
  onBuy: (power: CardPower) => void;
}

/** Powers that can change the card on the table. */
export function PowerActions({
  card,
  players,
  turn,
  onBuy,
}: PowerActionsProps) {
  const available = CARD_POWERS.filter((power) => canUse(power, card));
  if (available.length === 0) return null;

  return (
    <div className='grid auto-cols-fr grid-flow-col gap-2'>
      {available.map((power) => {
        const payer = players[payerOf(power, turn)];
        const cost = SHOP_COSTS[power];

        return (
          <Button
            key={power}
            variant='outline'
            size='sm'
            disabled={payer.hearts < cost}
            onClick={() => onBuy(power)}>
            {POWER_INFO[power].label}
            <span className='block truncate text-mute'>
              {payer.name} pays {cost} ♥
            </span>
          </Button>
        );
      })}
    </div>
  );
}
