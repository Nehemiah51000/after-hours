import { Button } from '@/components/ui/Button';
import type { RoomOffer } from '@/lib/game/types';

interface OfferActionsProps {
  offer: RoomOffer;
  onBuy: () => void;
  onSkip: () => void;
}

/** Claim or upgrade the room you landed on. */
export function OfferActions({ offer, onBuy, onSkip }: OfferActionsProps) {
  const verb = offer.kind === 'claim' ? 'Claim' : 'Upgrade';

  return (
    <div className='space-y-2'>
      <Button onClick={onBuy} disabled={!offer.affordable}>
        {offer.affordable
          ? `${verb} for ${offer.cost} ♥`
          : `${verb} needs ${offer.cost} ♥`}
      </Button>
      <Button variant='outline' onClick={onSkip}>
        Not now
      </Button>
    </div>
  );
}
