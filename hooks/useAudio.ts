import { useEffect } from 'react';
import { isOver } from '@/lib/game/turn';
import type { HeatLevel } from '@/lib/game/types';
import { cuesFor } from '@/lib/soundCues';
import { useGameStore } from '@/stores/gameStore';
import { useSoundStore } from '@/stores/soundStore';
import { playSound, setMuted, unlockAudio } from '@/utils/sound';

/** Milliseconds between heartbeats, matching the glow. 0 means silent. */
const BEAT: Record<HeatLevel, number> = { 1: 0, 2: 0, 3: 4000, 4: 1800 };

const GESTURES = ['pointerdown', 'pointerup', 'keydown'] as const;

/** All game audio is driven from here, so screens stay free of it. */
export function useAudio(active: boolean): void {
  const muted = useSoundStore((state) => state.muted);
  const beat = useGameStore((state) =>
    state.started && !state.paused && !isOver(state) && state.wishStep === null
      ? BEAT[state.heat]
      : 0,
  );

  useEffect(() => {
    void useSoundStore.persist.rehydrate();
    GESTURES.forEach((name) =>
      window.addEventListener(name, unlockAudio, true),
    );

    const unsubscribe = useGameStore.subscribe((state, prev) =>
      cuesFor(prev, state).forEach(playSound),
    );

    return () => {
      GESTURES.forEach((name) =>
        window.removeEventListener(name, unlockAudio, true),
      );
      unsubscribe();
    };
  }, []);

  useEffect(() => setMuted(muted), [muted]);

  useEffect(() => {
    if (!active || !beat) return;

    const timer = setInterval(() => {
      if (!document.hidden) playSound('heartbeat');
    }, beat);

    return () => clearInterval(timer);
  }, [active, beat]);
}
