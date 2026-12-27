'use client';

import { MotionConfig } from 'motion/react';
import { Board } from '@/components/board/Board';
import { BOARD } from '@/data/board';
import { ROOM_INFO, TILE_INFO } from '@/data/tiles';
import { useRestoreGame } from '@/hooks/useRestoreGame';
import { useTurnSequence } from '@/hooks/useTurnSequence';
import { heatFor } from '@/lib/game/heat';
import { useGameStore } from '@/stores/gameStore';
import { Die } from './Die';
import { LandingSheet } from './LandingSheet';
import { Scoreboard } from './Scoreboard';

export function GameScreen() {
  useRestoreGame();
  useTurnSequence();

  const {
    players,
    turn,
    phase,
    die,
    rolls,
    cap,
    goal,
    roll,
    endTurn,
    newGame,
  } = useGameStore();

  const current = players[turn];
  const tile = BOARD[current.position];
  const info =
    tile.kind === 'room' ? ROOM_INFO[tile.room] : TILE_INFO[tile.kind];

  return (
    <MotionConfig reducedMotion='user'>
      <main className='flex flex-1 flex-col justify-between gap-4'>
        <Scoreboard
          players={players}
          turn={turn}
          goal={goal}
          heat={heatFor(rolls, cap)}
        />

        <Board
          positions={[players[0].position, players[1].position]}
          activeTile={current.position}>
          <Die
            value={die}
            rolling={phase === 'rolling'}
            disabled={phase !== 'idle'}
            onRoll={roll}
          />
          <p aria-live='polite' className='mt-4 px-2 text-center text-sm'>
            {phase === 'idle'
              ? `${current.name}, tap the die`
              : phase === 'rolling'
                ? 'Rolling...'
                : `You rolled ${die}`}
          </p>
        </Board>

        <button
          type='button'
          onClick={newGame}
          className='rounded-xl border border-wine py-3 text-sm'>
          New game
        </button>

        <LandingSheet
          open={phase === 'landed'}
          tile={info}
          playerName={current.name}
          onClose={endTurn}
        />
      </main>
    </MotionConfig>
  );
}
