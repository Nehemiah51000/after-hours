import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { rollDie } from '@/lib/game/dice';
import type { DieFace } from '@/lib/game/types';
import { TIMING } from '@/lib/motion';

/** Which cells of a 3x3 grid hold a pip, per face. */
const PIPS: Record<DieFace, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

interface DieProps {
  value: DieFace;
  rolling: boolean;
  disabled: boolean;
  onRoll: () => void;
}

export function Die({ value, rolling, disabled, onRoll }: DieProps) {
  const [flicker, setFlicker] = useState<DieFace>(value);

  useEffect(() => {
    if (!rolling) return;
    const timer = setInterval(() => setFlicker(rollDie()), TIMING.flicker);
    return () => clearInterval(timer);
  }, [rolling]);

  const face = rolling ? flicker : value;

  return (
    <motion.button
      type='button'
      onClick={onRoll}
      disabled={disabled}
      aria-label={rolling ? 'Rolling' : `Die showing ${value}. Tap to roll`}
      className='grid size-20 grid-cols-3 grid-rows-3 rounded-2xl border border-red bg-linear-to-br from-red to-wine p-2.5 shadow-xl shadow-red/30'
      whileTap={{ scale: 0.88 }}
      animate={
        rolling
          ? { rotate: [0, 120, 240, 360], y: [0, -28, 0, -12, 0] }
          : { rotate: 0, y: 0 }
      }
      transition={{ duration: rolling ? TIMING.roll / 1000 : 0 }}>
      {Array.from({ length: 9 }, (_, cell) => (
        <span
          key={cell}
          className={`size-3 place-self-center rounded-full ${
            PIPS[face].includes(cell) ? 'bg-bone' : ''
          }`}
        />
      ))}
    </motion.button>
  );
}
