import { useEffect } from 'react';
import { TIMING } from '@/lib/motion';
import { useGameStore } from '@/stores/gameStore';
import { buzz } from '@/utils/haptics';

/** Plays the turn out beat by beat: tumble, walk, land. */
export function useTurnSequence(): void {
  const phase = useGameStore((state) => state.phase);
  const path = useGameStore((state) => state.path);
  const position = useGameStore((state) => state.players[state.turn].position);
  const advance = useGameStore((state) => state.advance);

  useEffect(() => {
    if (phase === 'landed') buzz([40, 60, 80]);
    if (phase !== 'rolling' && phase !== 'moving') return;

    const delay = phase === 'rolling' ? TIMING.roll : TIMING.hop;
    const timer = setTimeout(() => {
      if (phase === 'moving') buzz(15);
      advance();
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, path, position, advance]);
}
