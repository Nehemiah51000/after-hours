import { motion } from 'motion/react';

const HEARTS = 18;

/** A one-off shower of hearts for the winner. */
export function HeartRain() {
  return (
    <div
      aria-hidden
      className='pointer-events-none fixed inset-0 z-20 overflow-hidden'>
      {Array.from({ length: HEARTS }, (_, i) => (
        <motion.span
          key={i}
          className='absolute -top-10 text-2xl text-red'
          style={{ left: `${(i * 37) % 100}%` }}
          initial={{ y: 0, rotate: 0 }}
          animate={{ y: '110dvh', rotate: i % 2 ? 180 : -180 }}
          transition={{
            duration: 2.4 + (i % 4) * 0.4,
            delay: (i % 6) * 0.25,
            ease: 'easeIn',
          }}>
          ♥
        </motion.span>
      ))}
    </div>
  );
}
