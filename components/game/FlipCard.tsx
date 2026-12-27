import { motion } from 'motion/react';
import { Panel } from '@/components/ui/Panel';
import { HEAT_NAMES } from '@/lib/game/constants';
import type { ActiveCard } from '@/lib/game/types';

interface FlipCardProps {
  card: ActiveCard;
  text: string;
}

/** Lands face down, then turns over. */
export function FlipCard({ card, text }: FlipCardProps) {
  return (
    <div className='perspective-distant'>
      <motion.div
        className='grid transform-3d'
        initial={{ rotateY: 180 }}
        animate={{ rotateY: 0 }}
        transition={{ delay: 0.35, duration: 0.6, ease: 'easeInOut' }}>
        {/* Front and back share one grid cell. */}
        <Panel
          tone='inset'
          className='flex min-h-64 flex-col items-center justify-center p-5 text-center backface-hidden [grid-area:1/1]'>
          <p aria-hidden className='text-4xl'>
            {card.icon}
          </p>
          <h2 id='card-title' className='mt-2 text-sm text-red'>
            {card.title}, {HEAT_NAMES[card.level]}
          </h2>
          <p className='mt-4 font-display text-xl leading-snug'>{text}</p>
        </Panel>
        <div
          aria-hidden
          className='flex rotate-y-180 items-center justify-center rounded-2xl border-4 border-double border-red bg-linear-to-br from-wine to-ink font-display text-4xl backface-hidden [grid-area:1/1]'>
          AH
        </div>
      </motion.div>
    </div>
  );
}
