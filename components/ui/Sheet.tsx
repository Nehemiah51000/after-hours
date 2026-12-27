import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';

interface SheetProps {
  open: boolean;
  /** Id of the element that titles the dialog. */
  labelledBy: string;
  children: ReactNode;
}

/** A dialog that slides up from the bottom of the screen. */
export function Sheet({ open, labelledBy, children }: SheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className='fixed inset-0 z-10 overflow-y-auto bg-black/85'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}>
          <div className='flex min-h-full items-end justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]'>
            <motion.div
              role='dialog'
              aria-modal='true'
              aria-labelledby={labelledBy}
              className='w-full max-w-md space-y-3 rounded-3xl border border-red bg-velvet p-4'
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
              {children}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
