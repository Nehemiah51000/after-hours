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

/** Hearts unlock when the timer ends, or when the partner confirms. */
export function CardActions({
  card,
  partnerName,
  onResolve,
}: CardActionsProps) {
  const { remaining, running, start } = useCountdown(card.seconds);
  const done = () => onResolve('done');

  if (card.hearts === 0) {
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
            {remaining > 0
              ? 'Finish the timer to claim'
              : `Done, take ${card.hearts} ♥`}
          </Button>
        </>
      ) : (
        <HoldButton
          label={`${partnerName}, hold to confirm (+${card.hearts} ♥)`}
          onComplete={done}
        />
      )}
      <Button variant='link' size='sm' onClick={() => onResolve('skip')}>
        Skip, no questions asked
      </Button>
    </div>
  );
}
