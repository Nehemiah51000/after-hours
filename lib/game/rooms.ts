/** Claiming, upgrading and paying rent. */

import { RENT } from '@/data/rooms';
import { ROOM_INFO } from '@/data/tiles';
import {
  HEAT_LEVELS,
  ROOM_CLAIM_COST,
  ROOM_MAX_LEVEL,
  ROOM_UPGRADE_COST,
} from './constants';
import { isAllowed } from './deck';
import type {
  ActiveCard,
  CardTag,
  HeatLevel,
  PlayerIndex,
  RoomId,
  Rooms,
} from './types';

interface Visit {
  room: RoomId;
  rooms: Rooms;
  visitor: PlayerIndex;
  hearts: number;
  heat: HeatLevel;
  excluded: readonly CardTag[];
}

/** The card shown when a player lands on a room. */
export function roomCard({
  room,
  rooms,
  visitor,
  hearts,
  heat,
  excluded,
}: Visit): ActiveCard {
  const { label, icon } = ROOM_INFO[room];
  const owned = rooms[room];
  const base = {
    id: room,
    title: label,
    icon,
    level: heat,
    seconds: 0,
    hearts: 0,
    finish: 'pass' as const,
  };

  // Someone else's room: pay rent, no hotter than the current heat.
  if (owned && owned.owner !== visitor) {
    const tiers = RENT[room].slice(0, Math.min(owned.level, heat));
    const tier = tiers.findLastIndex((card) => isAllowed(card, excluded));
    const favour = tiers[tier];

    return {
      ...base,
      id: `rent-${room}`,
      title: `${label} rent`,
      text: favour.text,
      level: HEAT_LEVELS[tier],
      seconds: favour.seconds ?? 0,
      finish: 'confirm',
    };
  }

  if (owned && owned.level >= ROOM_MAX_LEVEL) {
    return {
      ...base,
      text: 'Your room is dressed in silk. Invite {p} in for a kiss.',
    };
  }

  const kind = owned ? 'upgrade' : 'claim';
  const cost = owned ? ROOM_UPGRADE_COST : ROOM_CLAIM_COST;
  const text = owned
    ? "Dress your room up so {p}'s rent gets hotter."
    : 'Nobody owns this room. Claim it and {p} pays you rent.';

  return {
    ...base,
    text,
    offer: { kind, room, cost, affordable: hearts >= cost },
  };
}

/** Claims a room, or raises its level if already owned. */
export function buyRoom(rooms: Rooms, room: RoomId, owner: PlayerIndex): Rooms {
  const level = (rooms[room]?.level ?? 0) + 1;
  return { ...rooms, [room]: { owner, level } };
}
