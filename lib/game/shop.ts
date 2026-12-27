/** What each power does to a card, and who pays for it. */

import { otherPlayer } from './players';
import type {
  ActiveCard,
  CardPower,
  HeatLevel,
  PlayerIndex,
  Power,
} from './types';

export function payerOf(power: Power, turn: PlayerIndex): PlayerIndex {
  return power === 'doubleIt' ? otherPlayer(turn) : turn;
}

/** Who performs the card: normally the player whose turn it is. */
export function performerOf(card: ActiveCard, turn: PlayerIndex): PlayerIndex {
  return card.power === 'yourTurn' ? otherPlayer(turn) : turn;
}

/** Only unmodified challenges can be changed, and doubling needs a timer. */
export function canUse(power: CardPower, card: ActiveCard): boolean {
  const challenge = card.finish === 'confirm' || card.finish === 'rate';
  return challenge && !card.power && (power !== 'doubleIt' || card.seconds > 0);
}

export function applyPower(power: CardPower, card: ActiveCard): ActiveCard {
  if (power === 'doubleIt')
    return { ...card, power, seconds: card.seconds * 2 };
  return { ...card, power, hearts: 0, finish: 'confirm' };
}

export function inChargeCard(level: HeatLevel): ActiveCard {
  return {
    id: 'in-charge',
    title: 'In charge',
    icon: '👑',
    text: "You're in charge. {p} follows your lead, within their limits.",
    level,
    seconds: 120,
    hearts: 0,
    finish: 'confirm',
    power: 'inCharge',
  };
}
