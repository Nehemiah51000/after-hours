/** Head-to-head challenges. Both play, one wins. {p} is the partner. */
import type { HeatLevel } from '@/lib/game/types';
import { c, type CardText } from './cards';

export const DUELS: Record<HeatLevel, CardText[]> = {
  1: [
    c(
      'Staring contest with {p}. First to blink or laugh loses, and owes a kiss.',
    ),
    c('Thumb war with {p}. The loser whispers a compliment.'),
    c('Each give your best pick-up line. First to smile loses.'),
  ],
  2: [
    c('Kiss {p} without using your hands. First to reach out loses.'),
    c(
      "Take turns kissing each other's necks. First to giggle or squirm loses.",
    ),
    c(
      'Rock, paper, scissors. The loser takes off one item.',
      undefined,
      'undress',
    ),
  ],
  3: [
    c('Trade slow neck kisses. Whoever moans first loses.'),
    c('Sit face to face, lips almost touching. First to close the gap loses.'),
    c(
      'One minute each of teasing. {p} decides together with you who melted first.',
    ),
  ],
  4: [
    c('Tease each other with hands behind your backs. First to beg loses.'),
    c('Each get one minute in control. Whoever breaks first obeys the other.'),
    c('Loser lies back while the winner does as they like, within limits.'),
  ],
};
