import { Button } from '@/components/ui/Button';
import { otherPlayer } from '@/lib/game/players';
import type { Outcome } from '@/lib/game/turn';
import type { ActiveCard, PlayerIndex } from '@/lib/game/types';
import { ChallengeActions } from './ChallengeActions';
import { DuelActions } from './DuelActions';
import { OfferActions } from './OfferActions';

interface CardActionsProps {
  card: ActiveCard;
  names: [string, string];
  performer: PlayerIndex;
  onResolve: (outcome: Outcome) => void;
}

/** Picks the right controls for the kind of card. */
export function CardActions({
  card,
  names,
  performer,
  onResolve,
}: CardActionsProps) {
  const skip = () => onResolve({ type: 'skip' });

  if (card.offer) {
    return (
      <OfferActions
        offer={card.offer}
        onBuy={() => onResolve({ type: 'buy' })}
        onSkip={skip}
      />
    );
  }

  if (card.finish === 'duel') {
    return (
      <DuelActions
        names={names}
        hearts={card.hearts}
        onWin={(winner) => onResolve({ type: 'duel', winner })}
        onSkip={skip}
      />
    );
  }

  if (card.finish === 'pass') {
    return (
      <Button onClick={() => onResolve({ type: 'done' })}>
        Pass the phone
      </Button>
    );
  }

  return (
    <ChallengeActions
      card={card}
      partnerName={names[otherPlayer(performer)]}
      onDone={(bonus) => onResolve({ type: 'done', bonus })}
      onSkip={skip}
    />
  );
}
