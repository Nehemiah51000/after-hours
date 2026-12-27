/**
 * Rent favours per room, from gentlest to hottest. {p} is the room's owner.
 * The first entry of each room must have no tags.
 */
import type { RoomId } from '@/lib/game/types';
import { c, type CardText } from './cards';

export const RENT: Record<RoomId, readonly CardText[]> = {
  couch: [
    c('Curl up against {p} and kiss them until they pull away.'),
    c('Straddle {p} on the couch and kiss their neck.', 60),
    c("Sit on {p}'s lap and move slowly. Their hands stay still.", 90),
  ],
  kitchen: [
    c('Pull {p} in by the waist for a slow kiss.'),
    c('Feed {p} something sweet from your fingers.', undefined, 'food'),
    c("Press {p} against the counter and kiss like you can't wait.", 60),
  ],
  shower: [
    c("Run your fingers through {p}'s hair as if you're washing it.", 45),
    c("Work oil or lotion slowly into {p}'s shoulders.", 90, 'oil'),
    c(
      "Undress {p} slowly, as if the water's already running.",
      undefined,
      'undress',
    ),
  ],
  bedroom: [
    c('Lie beside {p} and whisper what you love about their body.'),
    c('Lay {p} down and give them a slow back massage.', 90),
    c('Lose a layer each, then kiss {p} from neck to stomach.', 90, 'undress'),
  ],
};
