/** Card drawing: avoids repeats and respects switched-off tags. */

import { CARDS, type CardText } from '@/data/cards';
import { infoFor, TILE_INFO } from '@/data/tiles';
import { HEAT_LEVELS } from './constants';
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
function poolFor(category: CardCategory, { level, excluded }: DrawOptions) {
  for (const heat of HEAT_LEVELS.slice(0, level).reverse()) {
    const pool = CARDS[category][heat]
      .map((card, index) => ({
        ...card,
        id: `${category}-${heat}-${index}`,
        heat,
      }))
      .filter((card) => isAllowed(card, excluded));

    if (pool.length > 0) return pool;
  }
  // Unreachable while every category has an untagged Flirty card.
  throw new Error(`No playable ${category} cards`);
}

function drawCard(category: CardCategory, options: DrawOptions): Deal {
  const pool = poolFor(category, options);
  let used = options.used;
  let fresh = pool.filter((card) => !used.includes(card.id));

  // Every card has been seen: reshuffle just this pile.
  if (fresh.length === 0) {
    used = used.filter((id) => !pool.some((card) => card.id === id));
    fresh = pool;
  }

  const chosen = pick(fresh, options.random ?? Math.random);
  const { label, icon } = TILE_INFO[category];

  return {
    used: [...used, chosen.id],
    card: {
      id: chosen.id,
      title: label,
      icon,
      text: chosen.text,
      level: chosen.heat,
      seconds: chosen.seconds ?? 0,
      hearts: chosen.heat,
      mustFinish: true,
    },
  };
}

/** Deals the card for any tile except rooms, which live in rooms.ts. */
export function cardForTile(
  tile: Exclude<Tile, { kind: 'room' }>,
  options: DrawOptions,
): Deal {
  const { level, used, excluded, random = Math.random } = options;

  switch (tile.kind) {
    case 'wild':
      return drawCard(pick(CATEGORIES, random), options);
    case 'tease':
    case 'touch':
    case 'dare':
    case 'truth':
      return drawCard(tile.kind, options);
    case 'tied':
    case 'get-tied': {
      const { label, icon } = infoFor({ kind: 'tied' });
      const text = excluded.includes('restraint')
        ? 'Hands to yourself! Hold perfectly still while {p} teases you, within your limits.'
        : 'Tied up! Hands behind your back while {p} does as they please, within your limits.';
      return {
        used,
        card: {
          id: 'tied',
          title: label,
          icon,
          text,
          level,
          seconds: 60,
          hearts: level,
          mustFinish: true,
        },
      };
    }
    default: {
      const { label, icon } = infoFor(tile);
      const text = 'Catch your breath and steal a kiss from {p}.';
      return {
        used,
        card: {
          id: tile.kind,
          title: label,
          icon,
          text,
          level,
          seconds: 0,
          hearts: 0,
          mustFinish: false,
        },
      };
    }
  }
}
