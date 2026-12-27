import { Sheet } from '@/components/ui/Sheet';
import { POWER_INFO } from '@/data/powers';
import { otherPlayer } from '@/lib/game/players';
import { performerOf } from '@/lib/game/shop';
import type { Outcome, Player } from '@/lib/game/turn';
import type { ActiveCard, CardPower, PlayerIndex } from '@/lib/game/types';
import { CardActions } from './CardActions';
import { FlipCard } from './FlipCard';
import { PowerActions } from './PowerActions';
import { SafetyControls } from './SafetyControls';

interface CardSheetProps {
  card: ActiveCard | null;
  players: [Player, Player];
  turn: PlayerIndex;
  onResolve: (outcome: Outcome) => void;
  onPower: (power: CardPower) => void;
  onCool: () => void;
  onStop: () => void;
}

/** Slides up once the piece arrives. */
export function CardSheet({
  card,
  players,
  turn,
  onResolve,
  onPower,
  onCool,
  onStop,
}: CardSheetProps) {
  const names: [string, string] = [players[0].name, players[1].name];

  const renderCard = (current: ActiveCard) => {
    const performer = performerOf(current, turn);
    const text = current.text.replaceAll('{p}', names[otherPlayer(performer)]);

    return (
      <>
        <p className='text-center text-sm text-mute'>
          {names[performer]}, your card
          {current.power && `. ${POWER_INFO[current.power].label}!`}
        </p>

        {/* The key re-deals the flip and timer when the card changes. */}
        <div
          key={`${current.id}-${current.level}-${current.power}`}
          className='space-y-3'>
          <FlipCard card={current} text={text} />
          <CardActions
            card={current}
            names={names}
            performer={performer}
            onResolve={onResolve}
          />
        </div>

        <PowerActions
          card={current}
          players={players}
          turn={turn}
          onBuy={onPower}
        />
        <SafetyControls onCool={onCool} onStop={onStop} />
      </>
    );
  };

  return (
    <Sheet open={card !== null} labelledBy='card-title'>
      {card && renderCard(card)}
    </Sheet>
  );
}
