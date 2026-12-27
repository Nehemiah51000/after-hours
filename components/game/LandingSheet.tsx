import { AnimatePresence, motion } from 'motion/react';
import type { TileInfo } from '@/data/tiles';

interface LandingSheetProps {
  open: boolean;
  tile: TileInfo;
  playerName: string;
  onClose: () => void;
}

/** Slides up once the piece arrives. Cards replace its body in step 5. */
export function LandingSheet({
  open,
  tile,
  playerName,
  onClose,
}: LandingSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className='fixed inset-0 z-10 flex items-end justify-center bg-black/80 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}>
          <motion.div
            role='dialog'
            aria-modal='true'
            aria-labelledby='landing-title'
            className='w-full max-w-md rounded-3xl border border-red bg-velvet p-6 text-center'
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            <p aria-hidden className='text-5xl'>
              {tile.icon}
            </p>
            <h2 id='landing-title' className='mt-3 font-display text-3xl'>
              {tile.label}
            </h2>
            <p className='mt-2 text-mute'>{playerName}, you landed here.</p>
            <button
              type='button'
              autoFocus
              onClick={onClose}
              className='mt-6 w-full rounded-xl bg-red py-3 font-semibold'>
              Pass the phone
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
