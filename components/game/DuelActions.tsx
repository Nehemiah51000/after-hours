import { Button } from '@/components/ui/Button';
import type { PlayerIndex } from '@/lib/game/types';
import { SkipButton } from './SkipButton';

interface DuelActionsProps {
  names: [string, string];
  hearts: number;
  onWin: (winner: PlayerIndex) => void;
  onSkip: () => void;
}

/** Tap whoever won. */
export function DuelActions({
  names,
  hearts,
  onWin,
  onSkip,
}: DuelActionsProps) {
  return (
    <div className='space-y-2'>
      <p className='text-center text-sm text-mute'>
        Who won? They take {hearts} ♥
      </p>
      <div className='grid grid-cols-2 gap-2'>
        {([0, 1] as const).map((player) => (
          <Button
            key={player}
            className='truncate'
            onClick={() => onWin(player)}>
            {names[player]}
          </Button>
        ))}
      </div>
      <SkipButton onSkip={onSkip} />
    </div>
  );
}
