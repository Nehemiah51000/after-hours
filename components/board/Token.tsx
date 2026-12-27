import { motion } from 'motion/react';
import { cellFor } from '@/lib/game/layout';
import type { PlayerIndex } from '@/lib/game/types';
import { PLAYER_STYLES } from '@/data/playerStyles';

interface TokenProps {
  player: PlayerIndex;
  position: number;
}

/** A player's piece. It glides to its tile and hops on every move. */
export function Token({ player, position }: TokenProps) {
  const { row, column } = cellFor(position);

  return (
    <motion.div
      // The wrapper is one cell in size, so 100% means "one tile over".
      className={`absolute top-0 left-0 flex size-[calc(100%/7)] p-0.5 ${
        player === 0 ? 'justify-start' : 'justify-end'
      }`}
      initial={false}
      animate={{ x: `${(column - 1) * 100}%`, y: `${(row - 1) * 100}%` }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}>
      {/* Changing the key replays the hop. */}
      <motion.span
        key={position}
        role='img'
        aria-label={`Player ${player + 1}`}
        className={`size-4 rounded-full border-2 border-bone shadow-lg shadow-black ${PLAYER_STYLES[player]}`}
        animate={{ y: [0, -14, 0], scale: [1, 1.35, 1] }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
