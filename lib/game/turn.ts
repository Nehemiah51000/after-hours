/**
 * The turn as a state machine: idle -> rolling -> moving -> landed -> idle.
 * Pure functions only, so Apart mode can reuse them.
 */

import { BOARD } from '@/data/board';
import { DEFAULT_HEART_GOAL, PASS_START_HEARTS } from './constants';
import { planMove, TIED_INDEX } from './movement';
import type { DieFace, HeatLevel, PlayerIndex } from './types';

export interface Player {
  name: string;
  position: number;
  hearts: number;
}

export type TurnPhase = 'idle' | 'rolling' | 'moving' | 'landed';

export interface GameState {
  players: [Player, Player];
  turn: PlayerIndex;
  phase: TurnPhase;
  die: DieFace;
  /** Tiles still to be walked this turn. */
  path: number[];
  rolls: number;
  cap: HeatLevel;
  goal: number;
}

export function createGame(
  names: [string, string] = ['Player 1', 'Partner'],
): GameState {
  return {
    players: [
      { name: names[0], position: 0, hearts: 0 },
      { name: names[1], position: 0, hearts: 0 },
    ],
    turn: 0,
    phase: 'idle',
    die: 5,
    path: [],
    rolls: 0,
    cap: 4,
    goal: DEFAULT_HEART_GOAL,
  };
}

/** Returns a copy of the state with the current player changed. */
function updateCurrent(state: GameState, changes: Partial<Player>): GameState {
  const players: GameState['players'] = [...state.players];
  players[state.turn] = { ...players[state.turn], ...changes };
  return { ...state, players };
}

export function beginRoll(state: GameState, die: DieFace): GameState {
  if (state.phase !== 'idle') return state;

  const { path } = planMove(state.players[state.turn].position, die);
  return { ...state, die, path, rolls: state.rolls + 1, phase: 'rolling' };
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

  return { ...state, phase: 'landed' };
}

export function passTurn(state: GameState): GameState {
  if (state.phase !== 'landed') return state;
  return { ...state, turn: state.turn === 0 ? 1 : 0, phase: 'idle' };
}
