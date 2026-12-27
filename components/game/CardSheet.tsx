import { Sheet } from '@/components/ui/Sheet';
import type { Outcome } from '@/lib/game/turn';
import type { ActiveCard } from '@/lib/game/types';
import { CardActions } from './CardActions';
import { FlipCard } from './FlipCard';
import { SafetyControls } from './SafetyControls';

interface CardSheetProps {
  card: ActiveCard | null;
  playerName: string;
  partnerName: string;
  onResolve: (outcome: Outcome) => void;
  onCool: () => void;
  onStop: () => void;
}

/** Slides up once the piece arrives. */
export function CardSheet({
  card,
  playerName,
  partnerName,
  onResolve,
  onCool,
  onStop,
}: CardSheetProps) {
  return (
    <Sheet open={card !== null} labelledBy='card-title'>
      {card && (
        <>
          <p className='text-center text-sm text-mute'>
            {playerName}, your card
          </p>

          {/* The key restarts the flip and timer when the card changes. */}
          <div key={`${card.id}-${card.level}`} className='space-y-3'>
            <FlipCard
              card={card}
              text={card.text.replaceAll('{p}', partnerName)}
            />
            <CardActions
              card={card}
              partnerName={partnerName}
              onResolve={onResolve}
            />
          </div>

          <SafetyControls onCool={onCool} onStop={onStop} />
        </>
      )}
    </Sheet>
  );
}
