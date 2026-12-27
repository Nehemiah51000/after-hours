import { Sheet } from '@/components/ui/Sheet';
import { otherPlayer } from '@/lib/game/players';
import type { Outcome } from '@/lib/game/turn';
import type { ActiveCard, PlayerIndex } from '@/lib/game/types';
import { CardActions } from './CardActions';
import { FlipCard } from './FlipCard';
import { SafetyControls } from './SafetyControls';

interface CardSheetProps {
  card: ActiveCard | null;
  names: [string, string];
  turn: PlayerIndex;
  onResolve: (outcome: Outcome) => void;
  onCool: () => void;
  onStop: () => void;
}

/** Slides up once the piece arrives. */
export function CardSheet({
  card,
  names,
  turn,
  onResolve,
  onCool,
  onStop,
}: CardSheetProps) {
  return (
    <Sheet open={card !== null} labelledBy='card-title'>
      {card && (
        <>
          <p className='text-center text-sm text-mute'>
            {names[turn]}, your card
          </p>

          {/* The key restarts the flip and timer when the card changes. */}
          <div key={`${card.id}-${card.level}`} className='space-y-3'>
            <FlipCard
              card={card}
              text={card.text.replaceAll('{p}', names[otherPlayer(turn)])}
            />
            <CardActions
              card={card}
              names={names}
              turn={turn}
              onResolve={onResolve}
            />
          </div>

          <SafetyControls onCool={onCool} onStop={onStop} />
        </>
      )}
    </Sheet>
  );
}
