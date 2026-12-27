/** Works out which sounds a change in the game should make. */
import type { GameState } from '@/lib/game/turn';
import type { SoundName } from '@/utils/sound';

export function cuesFor(prev: GameState, next: GameState): SoundName[] {
  // Loading, starting and resetting a game stay silent.
  if (!prev.started || !next.started) return [];

  const changed = (test: (i: 0 | 1) => boolean) => test(0) || test(1);
  const cues: SoundName[] = [];

  if (prev.phase === 'idle' && next.phase === 'rolling') cues.push('roll');
  if (
    next.phase === 'moving' &&
    changed((i) => next.players[i].position !== prev.players[i].position)
  ) {
    cues.push('hop');
  }
  if (next.card && next.card !== prev.card) cues.push('flip');
  if (changed((i) => next.players[i].hearts > prev.players[i].hearts))
    cues.push('reward');
  if (changed((i) => next.players[i].hearts < prev.players[i].hearts))
    cues.push('spend');
  if (next.heat > prev.heat) cues.push('heatUp');
  if (next.heat < prev.heat) cues.push('heatDown');
  if (prev.winner === null && next.winner !== null) cues.push('win');

  return cues;
}
