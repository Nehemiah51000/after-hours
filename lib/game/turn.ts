/**
 * The turn as a state machine: idle -> rolling -> moving -> landed -> idle.
 * Pure functions only, so Apart mode can reuse them.
 */

import { BOARD } from '@/data/board';
import { PASS_START_HEARTS, SHOP_COSTS } from './constants';
import { cardForTile } from './deck';
import { clampHeat, heatAfterRoll, type HeatState } from './heat';
import { planMove, TIED_INDEX } from './movement';
import { otherPlayer } from './players';
import { buyRoom, roomCard } from './rooms';
import { DEFAULT_SETTINGS, type GameSettings } from './settings';
import { applyPower, canUse, inChargeCard, payerOf } from './shop';
import type {
  ActiveCard,
  CardPower,
  CardTag,
  DieFace,
  HeatLevel,
  PlayerIndex,
  Rooms,
} from './types';

export interface Player {
  name: string;
  position: number;
  hearts: number;
}

export type TurnPhase = 'idle' | 'rolling' | 'moving' | 'landed';

export type Outcome =
  | { type: 'done'; bonus?: number }
  | { type: 'duel'; winner: PlayerIndex }
  | { type: 'buy' }
  | { type: 'skip' };

export interface GameState extends HeatState {
  players: [Player, Player];
  started: boolean;
  /** True while the players are back at the menu. */
  paused: boolean;
  turn: PlayerIndex;
  phase: TurnPhase;
  die: DieFace;
  /** Tiles still to be walked this turn. */
  path: number[];
  /** Hottest level the couple agreed to. */
  cap: HeatLevel;
  goal: number;
  card: ActiveCard | null;
  used: string[];
  excluded: CardTag[];
  rooms: Rooms;
  winner: PlayerIndex | null;
  /** True once someone taps "Stop game". */
  ended: boolean;
  /** Each player's sealed wish. Empty if they left none. */
  wishes: [string, string];
  /** Who is writing their wish now. Null once both are sealed. */
  wishStep: PlayerIndex | null;
}

export function createGame(
  settings: GameSettings = DEFAULT_SETTINGS,
): GameState {
  const [first, second] = settings.names.map((name) => name.trim());

  return {
    players: [
      { name: first || 'Player 1', position: 0, hearts: 0 },
      { name: second || 'Partner', position: 0, hearts: 0 },
    ],
    wishes: ['', ''],
    wishStep: 0,
    started: false,
    paused: false,
    turn: 0,
    phase: 'idle',
    die: 5,
    path: [],
    heat: 1,
    heatRolls: 0,
    cap: settings.cap,
    goal: settings.goal,
    card: null,
    used: [],
    excluded: settings.excluded,
    rooms: {},
    winner: null,
    ended: false,
  };
}

export function isOver(state: GameState): boolean {
  return state.ended || state.winner !== null;
}

/** True when there is an unfinished game to come back to. */
export function hasDraft(state: GameState): boolean {
  return state.started && !isOver(state);
}

/** Returns a copy of the state with one player changed. */
function updatePlayer(
  state: GameState,
  index: PlayerIndex,
  changes: Partial<Player>,
): GameState {
  const players: GameState['players'] = [...state.players];
  players[index] = { ...players[index], ...changes };
  return { ...state, players };
}

function addHearts(
  state: GameState,
  index: PlayerIndex,
  amount: number,
): GameState {
  return updatePlayer(state, index, {
    hearts: state.players[index].hearts + amount,
  });
}

/** Whoever has reached the goal, checking the player in turn first. */
function findWinner({ players, turn, goal }: GameState): PlayerIndex | null {
  return (
    [turn, otherPlayer(turn)].find((i) => players[i].hearts >= goal) ?? null
  );
}

/** Returns the hearts spent on a card that won't be played. */
function refundPower(state: GameState): GameState {
  const power = state.card?.power;
  if (!power) return state;

  return addHearts(state, payerOf(power, state.turn), SHOP_COSTS[power]);
}

/** Deals a card for the tile under the current player. */
function dealCard(state: GameState): GameState {
  const { position, hearts } = state.players[state.turn];
  const tile = BOARD[position];
  const { heat, used, excluded, rooms, turn } = state;

  if (tile.kind === 'room') {
    const card = roomCard({
      room: tile.room,
      rooms,
      visitor: turn,
      hearts,
      heat,
      excluded,
    });
    return { ...state, card };
  }

  return { ...state, ...cardForTile(tile, { level: heat, used, excluded }) };
}

export function beginRoll(state: GameState, die: DieFace): GameState {
  if (state.phase !== 'idle' || isOver(state)) return state;

  const { path } = planMove(state.players[state.turn].position, die);
  return {
    ...state,
    ...heatAfterRoll(state, state.cap),
    die,
    path,
    phase: 'rolling',
  };
}

/** Moves the sequence forward by one beat. */
export function advance(state: GameState): GameState {
  if (state.phase === 'rolling') return { ...state, phase: 'moving' };
  if (state.phase !== 'moving') return state;

  const player = state.players[state.turn];

  if (state.path.length > 0) {
    const [next, ...rest] = state.path;
    const bonus = next === 0 ? PASS_START_HEARTS : 0;

    return updatePlayer({ ...state, path: rest }, state.turn, {
      position: next,
      hearts: player.hearts + bonus,
    });
  }

  // One extra glide for anyone caught by "get tied".
  if (BOARD[player.position].kind === 'get-tied') {
    return updatePlayer(state, state.turn, { position: TIED_INDEX });
  }

  return dealCard({ ...state, phase: 'landed' });
}

/** Settles the card, checks for a winner and hands over the turn. */
export function resolveCard(state: GameState, outcome: Outcome): GameState {
  const { card, turn } = state;
  if (state.phase !== 'landed' || !card) return state;

  const settled = outcome.type === 'skip' ? refundPower(state) : state;
  let next: GameState = { ...settled, phase: 'idle', card: null };

  if (outcome.type === 'done') {
    next = addHearts(next, turn, card.hearts + (outcome.bonus ?? 0));
  } else if (outcome.type === 'duel') {
    next = addHearts(next, outcome.winner, card.hearts);
  } else if (outcome.type === 'buy' && card.offer?.affordable) {
    const rooms = buyRoom(next.rooms, card.offer.room, turn);
    next = { ...addHearts(next, turn, -card.offer.cost), rooms };
  }

  const winner = findWinner(next);
  // "In charge" happens before the roll, so the turn doesn't pass.
  const nextTurn = card.power === 'inCharge' ? turn : otherPlayer(turn);
  return { ...next, winner, turn: winner ?? nextTurn };
}

/** Changes the card on the table, if the payer can afford it. */
export function buyPower(state: GameState, power: CardPower): GameState {
  const { card, turn } = state;
  if (state.phase !== 'landed' || !card || !canUse(power, card)) return state;

  const payer = payerOf(power, turn);
  if (state.players[payer].hearts < SHOP_COSTS[power]) return state;

  return {
    ...addHearts(state, payer, -SHOP_COSTS[power]),
    card: applyPower(power, card),
  };
}

/** Buys two minutes in charge before rolling. */
export function takeCharge(state: GameState): GameState {
  const { turn, players, heat } = state;
  if (state.phase !== 'idle' || isOver(state)) return state;
  if (players[turn].hearts < SHOP_COSTS.inCharge) return state;

  const paid = addHearts(state, turn, -SHOP_COSTS.inCharge);
  return { ...paid, phase: 'landed', card: inChargeCard(heat) };
}

/** Turns the heat up or down, within the agreed limit. */
export function setHeat(state: GameState, level: number): GameState {
  if (isOver(state)) return state;

  return { ...state, heat: clampHeat(level, state.cap), heatRolls: 0 };
}

/** Drops one level and swaps any face-up card for a gentler one. */
export function coolDown(state: GameState): GameState {
  if (isOver(state)) return state;

  const cooled = refundPower(setHeat(state, state.heat - 1));
  if (state.phase !== 'landed') return cooled;

  // A bought card has no tile behind it, so it is simply put away.
  if (state.card?.power === 'inCharge')
    return { ...cooled, phase: 'idle', card: null };
  return dealCard(cooled);
}

export function stopGame(state: GameState): GameState {
  return {
    ...state,
    ended: true,
    phase: 'idle',
    path: [],
    card: null,
    wishes: ['', ''],
  };
}

export function pauseGame(state: GameState): GameState {
  return { ...state, paused: true };
}

/** Returns to the draft, applying the latest limits from the menu. */
export function resumeGame(
  state: GameState,
  { cap, excluded }: GameSettings,
): GameState {
  return {
    ...state,
    paused: false,
    cap,
    excluded,
    heat: clampHeat(state.heat, cap),
  };
}

/** Locks away the current writer's wish and moves to the next. */
export function sealWish(state: GameState, wish: string): GameState {
  const { wishStep } = state;
  if (wishStep === null) return state;

  const wishes: GameState['wishes'] = [...state.wishes];
  wishes[wishStep] = wish.trim();

  return { ...state, wishes, wishStep: wishStep === 0 ? 1 : null };
}
