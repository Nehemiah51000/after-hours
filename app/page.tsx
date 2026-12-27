'use client';

import { useState } from 'react';
import { Board } from '@/components/board/Board';
import { BOARD } from '@/data/board';

/** Temporary board preview. The real game screen replaces it in step 4. */
export default function HomePage() {
  const [position, setPosition] = useState(0);

  return (
    <main className='flex flex-1 flex-col justify-center gap-4'>
      <h1 className='text-center font-display text-3xl uppercase tracking-widest'>
        After <span className='text-red'>Hours</span>
      </h1>

      <Board positions={[position, 0]} activeTile={position}>
        <button
          type='button'
          onClick={() => setPosition((current) => (current + 1) % BOARD.length)}
          className='rounded-lg bg-red px-6 py-3 font-semibold'>
          Step
        </button>
      </Board>
    </main>
  );
}
