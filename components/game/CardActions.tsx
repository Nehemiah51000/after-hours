import { Button } from '@/components/ui/Button';
import { HoldButton } from '@/components/ui/HoldButton';
import { useCountdown } from '@/hooks/useCountdown';
import type { Outcome } from '@/lib/game/turn';
import type { ActiveCard } from '@/lib/game/types';

interface CardActionsProps {
  card: ActiveCard;
  partnerName: string;
  onResolve: (outcome: Outcome) => void;
}

/** Buy a room, finish a challenge or simply pass the phone. */
export function CardActions({
  card,
  partnerName,
  onResolve,
}: CardActionsProps) {
  const { remaining, running, start } = useCountdown(card.seconds);
  const done = () => onResolve('done');
  const reward = card.hearts > 0 ? ` (+${card.hearts} ♥)` : '';

  if (card.offer) {
    const { kind, cost, affordable } = card.offer;
    const verb = kind === 'claim' ? 'Claim' : 'Upgrade';

    return (
      <div className='space-y-2'>
        <Button onClick={() => onResolve('buy')} disabled={!affordable}>
          {affordable ? `${verb} for ${cost} ♥` : `${verb} needs ${cost} ♥`}
        </Button>
        <Button variant='outline' onClick={() => onResolve('skip')}>
          Not now
        </Button>
      </div>
    );
  }

  if (!card.mustFinish) {
    return <Button onClick={done}>Pass the phone</Button>;
  }

  return (
    <div className='space-y-2'>
      {card.seconds > 0 ? (
        <>
          <Button
            variant='outline'
            onClick={start}
            disabled={running}
            className='tabular-nums disabled:opacity-100'>
            {!running
              ? `Start ${card.seconds}s timer`
              : remaining > 0
                ? `${remaining}s`
                : 'Time!'}
          </Button>
          <Button onClick={done} disabled={remaining > 0}>
            {remaining > 0 ? 'Finish the timer first' : `Done${reward}`}
          </Button>
        </>
      ) : (
        <HoldButton
          label={`${partnerName}, hold to confirm${reward}`}
          onComplete={done}
        />
      )}
      <Button variant='link' size='sm' onClick={() => onResolve('skip')}>
        Skip, no questions asked
      </Button>
    </div>
  );
}
