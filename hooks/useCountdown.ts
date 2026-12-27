import { useEffect, useState } from 'react';
import { buzz } from '@/utils/haptics';
import { playSound } from '@/utils/sound';

/** A start-on-demand countdown that buzzes when time is up. */
export function useCountdown(seconds: number) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || remaining === 0) return;

    const timer = setTimeout(() => {
      if (remaining === 1) {
        buzz([200, 100, 200]);
        playSound('timeUp');
      } else if (remaining <= 4) {
        playSound('tick');
      }
      setRemaining(remaining - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [running, remaining]);

  return { remaining, running, start: () => setRunning(true) };
}
