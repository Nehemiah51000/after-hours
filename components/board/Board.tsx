import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { BOARD } from '@/data/board';
import { BoardTile } from './BoardTile';
import { Token } from './Token';
import type { Rooms } from '@/lib/game/types';

interface BoardProps {
  positions: readonly [number, number];
  activeTile: number;
  /** Content for the middle of the board, such as the dice. */
  children?: ReactNode;
  rooms: Rooms;
}

export function Board({ positions, activeTile, children, rooms }: BoardProps) {
  return (
    <MotionConfig reducedMotion='user'>
      <div className='relative aspect-square w-full'>
        <div className='grid size-full grid-cols-7 grid-rows-7 gap-0.5'>
          {BOARD.map((tile, index) => (
            <BoardTile
              key={index}
              tile={tile}
              index={index}
              active={index === activeTile}
              owned={tile.kind === 'room' ? rooms[tile.room] : undefined}
            />
          ))}
          <div className='col-start-2 col-end-7 row-start-2 row-end-7 flex flex-col items-center justify-center'>
            {children}
          </div>
        </div>

        <div className='pointer-events-none absolute inset-0'>
          <Token player={0} position={positions[0]} />
          <Token player={1} position={positions[1]} />
        </div>
      </div>
    </MotionConfig>
  );
}
