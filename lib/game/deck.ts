/** Card drawing: avoids repeats and respects switched-off tags. */

import { CARDS, type CardText } from '@/data/cards';
import { DUELS } from '@/data/duels';
import { infoFor } from '@/data/tiles';
import { DUEL_HEARTS, HEAT_LEVELS } from './constants';
import type {
  ActiveCard,
  CardCategory,
  CardTag,
  HeatLevel,
  Tile,
} from './types';

export interface DrawOptions {
  level: HeatLevel;
  /** Ids already played. */
  used: string[];
  excluded: readonly CardTag[];
  random?: () => number;
}

export interface Deal {
  card: ActiveCard;
  used: string[];
}

type Pile = Record<HeatLevel, readonly CardText[]>;

const CATEGORIES: readonly CardCategory[] = ['tease', 'touch', 'dare', 'truth'];

function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

/** False if the card uses anything the couple switched off. */
export function isAllowed(
  card: CardText,
  excluded: readonly CardTag[],
): boolean {
  return !card.tags?.some((tag) => excluded.includes(tag));
}

/** Allowed cards at this level, falling back to gentler ones if none remain. */
function poolFor(name: string, pile: Pile, { level, excluded }: DrawOptions) {
  for (const heat of HEAT_LEVELS.slice(0, level).reverse()) {
    const pool = pile[heat]
      .map((card, index) => ({ ...card, id: `${name}-${heat}-${index}`, heat }))
      .filter((card) => isAllowed(card, excluded));

    if (pool.length > 0) return pool;
  }
  // Unreachable while every pile has an untagged Flirty card.
  throw new Error(`No playable ${name} cards`);
}

/** Picks an unseen card from a pile, reshuffling it once all are seen. */
function drawFrom(name: string, pile: Pile, options: DrawOptions) {
  const pool = poolFor(name, pile, options);
  let used = options.used;
  let fresh = pool.filter((card) => !used.includes(card.id));

  if (fresh.length === 0) {
    used = used.filter((id) => !pool.some((card) => card.id === id));
    fresh = pool;
  }

  const chosen = pick(fresh, options.random ?? Math.random);
  return { chosen, used: [...used, chosen.id] };
}

/** Deals the card for any tile except rooms, which live in rooms.ts. */
export function cardForTile(
  tile: Exclude<Tile, { kind: 'room' }>,
  options: DrawOptions,
): Deal {
  const { level, used, excluded, random = Math.random } = options;
  const kind = tile.kind === 'wild' ? pick(CATEGORIES, random) : tile.kind;
  const { label: title, icon } = infoFor({ kind });

  switch (kind) {
    case 'tease':
    case 'touch':
    case 'dare':
    case 'truth': {
      const { chosen, used: seen } = drawFrom(kind, CARDS[kind], options);
      return {
        used: seen,
        card: {
          id: chosen.id,
          title,
          icon,
          text: chosen.text,
          level: chosen.heat,
          seconds: chosen.seconds ?? 0,
          hearts: chosen.heat,
          // Performances get rated by the partner.
          finish: kind === 'tease' || kind === 'dare' ? 'rate' : 'confirm',
        },
      };
    }
    case 'duel': {
      const { chosen, used: seen } = drawFrom(kind, DUELS, options);
      return {
        used: seen,
        card: {
          id: chosen.id,
          title,
          icon,
          text: chosen.text,
          level: chosen.heat,
          seconds: 0,
          hearts: DUEL_HEARTS,
          finish: 'duel',
        },
      };
    }
    case 'tied':
    case 'get-tied': {
      const text = excluded.includes('restraint')
        ? 'Hands to yourself! Hold perfectly still while {p} teases you, within your limits.'
        : 'Tied up! Hands behind your back while {p} does as they please, within your limits.';
      const tied = infoFor({ kind: 'tied' });
      return {
        used,
        card: {
          id: 'tied',
          title: tied.label,
          icon: tied.icon,
          text,
          level,
          seconds: 60,
          hearts: level,
          finish: 'confirm',
        },
      };
    }
    default: {
      const text = 'Catch your breath and steal a kiss from {p}.';
      return {
        used,
        card: {
          id: kind,
          title,
          icon,
          text,
          level,
          seconds: 0,
          hearts: 0,
          finish: 'pass',
        },
      };
    }
  }
}
