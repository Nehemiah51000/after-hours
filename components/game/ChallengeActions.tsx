import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { HoldButton } from '@/components/ui/HoldButton';
import { useCountdown } from '@/hooks/useCountdown';
import type { ActiveCard } from '@/lib/game/types';
import { MeltRating } from './MeltRating';
import { SkipButton } from './SkipButton';

interface ChallengeActionsProps {
  card: ActiveCard;
  partnerName: string;
  onDone: (bonus?: number) => void;
  onSkip: () => void;
}

/** Finish the challenge, then get rated if it was a performance. */
export function ChallengeActions({
  card,
  partnerName,
  onDone,
  onSkip,
}: ChallengeActionsProps) {
  const { remaining, running, start } = useCountdown(card.seconds);
  const [finished, setFinished] = useState(false);
  const rated = card.finish === 'rate';

  const complete = () => (rated ? setFinished(true) : onDone());

  if (finished) {
    return (
      <MeltRating
        partnerName={partnerName}
        hearts={card.hearts}
        onRate={onDone}
      />
    );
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
          <Button onClick={complete} disabled={remaining > 0}>
            {remaining > 0 ? 'Finish the timer first' : 'Done'}
          </Button>
        </>
      ) : (
        <HoldButton
          label={`${partnerName}, hold once it's done`}
          onComplete={complete}
        />
      )}
      <SkipButton onSkip={onSkip} />
    </div>
  );
}
