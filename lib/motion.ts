/** Animation and gesture timings in milliseconds, tuned in one place. */
export const TIMING = {
  /** How long the die tumbles. */
  roll: 900,
  /** Pause on each tile while walking. */
  hop: 340,
  /** How often the tumbling die shows a new face. */
  flicker: 90,
  /** How long the partner holds to confirm a card. */
  hold: 1200,
} as const;
