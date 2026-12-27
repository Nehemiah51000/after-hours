import { AnimatePresence, motion } from 'motion/react';
import type { Outcome } from '@/lib/game/turn';
import type { ActiveCard } from '@/lib/game/types';
import { CardTimer } from './CardTimer';
import { FlipCard } from './FlipCard';
import { SafetyControls } from './SafetyControls';

interface CardSheetProps {
  card: ActiveCard | null;
  playerName: string;
  partnerName: string;
  onResolve: (outcome: Outcome) => void;
  onCool: () => void;
  onStop: () => void;
}

/** Slides up once the piece arrives. */
export function CardSheet({
  card,
  playerName,
  partnerName,
  onResolve,
  onCool,
  onStop,
}: CardSheetProps) {
  return (
    <AnimatePresence>
      {card && (
        <motion.div
          className='fixed inset-0 z-10 overflow-y-auto bg-black/85'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}>
          <div className='flex min-h-full items-end justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]'>
            <motion.div
              role='dialog'
              aria-modal='true'
              aria-labelledby='card-title'
              className='w-full max-w-md space-y-3 rounded-3xl border border-red bg-velvet p-4'
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
              <p className='text-center text-sm text-mute'>
                {playerName}, your card
              </p>

              {/* The key restarts the flip and timer when the card changes. */}
              <div key={`${card.id}-${card.level}`} className='space-y-3'>
                <FlipCard
                  card={card}
                  text={card.text.replaceAll('{p}', partnerName)}
                />
                {card.seconds > 0 && <CardTimer seconds={card.seconds} />}
              </div>

              <button
                type='button'
                onClick={() => onResolve('done')}
                className='w-full rounded-xl bg-red py-3 font-semibold'>
                {card.hearts > 0
                  ? `Done, take ${card.hearts} ♥`
                  : 'Pass the phone'}
              </button>
              {card.hearts > 0 && (
                <button
                  type='button'
                  onClick={() => onResolve('skip')}
                  className='w-full py-2 text-sm text-mute underline'>
                  Skip, no questions asked
                </button>
              )}
              <SafetyControls onCool={onCool} onStop={onStop} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
