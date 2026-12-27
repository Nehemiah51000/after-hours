/**
 * The turn as a state machine: idle -> rolling -> moving -> landed -> idle.
 * Pure functions only, so Apart mode can reuse them.
 */

import { BOARD } from '@/data/board';
import { PASS_START_HEARTS } from './constants';
import { cardForTile } from './deck';
import { clampHeat, heatAfterRoll, type HeatState } from './heat';
import { planMove, TIED_INDEX } from './movement';
import { otherPlayer } from './players';
import { DEFAULT_SETTINGS, type GameSettings } from './settings';
import { buyRoom, roomCard } from './rooms';
import type {
  ActiveCard,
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

export type Outcome = 'done' | 'skip' | 'buy';

export interface GameState extends HeatState {
  players: [Player, Player];
  started: boolean;
  rooms: Rooms;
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
  winner: PlayerIndex | null;
  /** True once someone taps "Stop game". */
  ended: boolean;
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
    winner: null,
    ended: false,
    rooms: {},
  };
}

export function isOver(state: GameState): boolean {
  return state.ended || state.winner !== null;
}

/** True when there is an unfinished game to come back to. */
export function hasDraft(state: GameState): boolean {
  return state.started && !isOver(state);
}

/** Returns a copy of the state with the current player changed. */
function updateCurrent(state: GameState, changes: Partial<Player>): GameState {
  const players: GameState['players'] = [...state.players];
  players[state.turn] = { ...players[state.turn], ...changes };
  return { ...state, players };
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

    return updateCurrent(
      { ...state, path: rest },
      { position: next, hearts: player.hearts + bonus },
    );
  }

  // One extra glide for anyone caught by "get tied".
  if (BOARD[player.position].kind === 'get-tied') {
    return updateCurrent(state, { position: TIED_INDEX });
  }

  return dealCard({ ...state, phase: 'landed' });
}

/** Settles the card, checks for a winner and hands over the turn. */
export function resolveCard(state: GameState, outcome: Outcome): GameState {
  const { card } = state;
  if (state.phase !== 'landed' || !card) return state;

  let { hearts } = state.players[state.turn];
  let { rooms } = state;

  if (outcome === 'done') hearts += card.hearts;
  if (outcome === 'buy' && card.offer?.affordable) {
    hearts -= card.offer.cost;
    rooms = buyRoom(rooms, card.offer.room, state.turn);
  }

  const winner = hearts >= state.goal ? state.turn : null;
  const settled = updateCurrent(
    { ...state, rooms, phase: 'idle', card: null },
    { hearts },
  );

  // The turn stays with the winner; otherwise it passes over.
  const turn = winner === null ? otherPlayer(state.turn) : state.turn;
  return { ...settled, winner, turn };
}

/** Turns the heat up or down, within the agreed limit. */
export function setHeat(state: GameState, level: number): GameState {
  if (isOver(state)) return state;

  return { ...state, heat: clampHeat(level, state.cap), heatRolls: 0 };
}

/** Drops one level and swaps any face-up card for a gentler one. */
export function coolDown(state: GameState): GameState {
  if (isOver(state)) return state;

  const cooled = setHeat(state, state.heat - 1);
  return state.phase === 'landed' ? dealCard(cooled) : cooled;
}

export function stopGame(state: GameState): GameState {
  return { ...state, ended: true, phase: 'idle', path: [], card: null };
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
